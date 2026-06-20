import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import QRCode from 'qrcode';
import { connectDatabase } from '../src/config/db.js';
import { PAYMENT_METHODS, PAYMENT_STATUS } from '../src/constants/payment.js';
import { PERMISSIONS, ROLE_LABELS, ROLES } from '../src/constants/roles.js';
import {
  ActivityLog,
  Complaint,
  Expense,
  GuestMeal,
  Meal,
  Menu,
  Mess,
  Notice,
  Payment,
  Report,
  Role,
  Setting,
  User,
  UtilityBill
} from '../src/models/index.js';
import { buildMonthlySummary } from '../src/services/report.service.js';
import { monthKey, normalizeDate } from '../src/utils/date.js';

const passwordHash = await bcrypt.hash('Password123!', 12);

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function upsertUser(payload) {
  const user = await User.findOneAndUpdate(
    { email: payload.email },
    { $set: payload, $setOnInsert: { passwordHash } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  if (!user.qrCodeDataUrl) {
    user.qrCodeDataUrl = await QRCode.toDataURL(`mess-manager-bd:user:${user._id}`);
    await user.save();
  }

  return user;
}

async function seed() {
  await connectDatabase();

  await Role.bulkWrite(
    Object.values(ROLES).map((role) => ({
      updateOne: {
        filter: { name: role },
        update: {
          name: role,
          label: ROLE_LABELS[role],
          permissions: Object.values(PERMISSIONS),
          system: true
        },
        upsert: true
      }
    }))
  );

  const mess = await Mess.findOneAndUpdate(
    { slug: slugify('Dhaka Green Mess') },
    {
      name: 'Dhaka Green Mess',
      slug: 'dhaka-green-mess',
      address: {
        line1: 'House 14, Road 7',
        area: 'Dhanmondi',
        city: 'Dhaka',
        district: 'Dhaka',
        postalCode: '1209'
      },
      contactPhone: '+8801711000000',
      subscription: {
        plan: 'professional',
        status: 'active',
        monthlyFee: 1490
      },
      status: 'active'
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const admin = await upsertUser({
    name: 'Super Admin',
    email: 'admin@mess.test',
    phone: '+8801700000001',
    role: ROLES.SUPER_ADMIN,
    status: 'active',
    district: 'Dhaka'
  });

  const manager = await upsertUser({
    name: 'Rahim Manager',
    email: 'manager@mess.test',
    phone: '+8801700000002',
    role: ROLES.MESS_MANAGER,
    mess: mess._id,
    status: 'active',
    district: 'Dhaka'
  });

  const members = await Promise.all(
    [
      ['Karim Ahmed', 'karim@mess.test', '+8801700000011'],
      ['Nusrat Jahan', 'nusrat@mess.test', '+8801700000012'],
      ['Sabbir Hossain', 'sabbir@mess.test', '+8801700000013'],
      ['Mitu Akter', 'mitu@mess.test', '+8801700000014']
    ].map(([name, email, phone]) =>
      upsertUser({
        name,
        email,
        phone,
        role: ROLES.MEMBER,
        mess: mess._id,
        status: 'active',
        district: 'Dhaka',
        address: 'Dhanmondi, Dhaka'
      })
    )
  );

  mess.manager = manager._id;
  await mess.save();

  const month = monthKey();
  const today = normalizeDate();

  await Expense.deleteMany({ mess: mess._id, month });
  await Expense.insertMany([
    {
      mess: mess._id,
      date: today,
      month,
      category: 'bazaar',
      amount: 4200,
      vendor: 'New Market Bazaar',
      description: 'Rice, lentil, vegetables, fish',
      paidBy: manager._id,
      createdBy: manager._id,
      items: [
        { name: 'Rice', quantity: 25, unit: 'kg', unitPrice: 68, total: 1700 },
        { name: 'Vegetables', quantity: 1, unit: 'lot', unitPrice: 1300, total: 1300 },
        { name: 'Fish', quantity: 5, unit: 'kg', unitPrice: 240, total: 1200 }
      ]
    },
    {
      mess: mess._id,
      date: today,
      month,
      category: 'grocery',
      amount: 1850,
      vendor: 'Local Store',
      description: 'Oil, spices, salt',
      paidBy: manager._id,
      createdBy: manager._id
    }
  ]);

  await UtilityBill.findOneAndUpdate(
    { mess: mess._id, billingMonth: month, type: 'electricity' },
    {
      mess: mess._id,
      billingMonth: month,
      type: 'electricity',
      amount: 3200,
      status: 'pending',
      splitMode: 'equal',
      createdBy: manager._id
    },
    { upsert: true, new: true }
  );

  await Meal.deleteMany({ mess: mess._id, date: today });
  await Meal.insertMany(
    members.map((member) => ({
      mess: mess._id,
      member: member._id,
      date: today,
      breakfast: { enabled: true, count: 1 },
      lunch: { enabled: true, count: 1 },
      dinner: { enabled: true, count: 1 },
      enteredBy: member._id
    }))
  );

  await GuestMeal.create({
    mess: mess._id,
    hostMember: members[0]._id,
    date: today,
    mealSlot: 'dinner',
    count: 2,
    amount: 180,
    enteredBy: members[0]._id,
    note: 'Two guests for dinner'
  });

  await Payment.deleteMany({ mess: mess._id, month });
  await Payment.insertMany([
    {
      mess: mess._id,
      member: members[0]._id,
      month,
      amount: 3500,
      method: PAYMENT_METHODS.BKASH,
      status: PAYMENT_STATUS.VERIFIED,
      transactionId: 'BKS123456',
      senderNumber: '+8801700000011',
      submittedAt: new Date(),
      verifiedBy: manager._id,
      verifiedAt: new Date()
    },
    {
      mess: mess._id,
      member: members[1]._id,
      month,
      amount: 3500,
      method: PAYMENT_METHODS.NAGAD,
      status: PAYMENT_STATUS.SUBMITTED,
      transactionId: 'NGD789012',
      senderNumber: '+8801700000012',
      submittedAt: new Date()
    }
  ]);

  await Menu.findOneAndUpdate(
    { mess: mess._id, date: today },
    {
      mess: mess._id,
      date: today,
      breakfast: { items: ['Ruti', 'Dal', 'Dim Bhaji'] },
      lunch: { items: ['Rice', 'Dal', 'Fish Curry', 'Vegetable'] },
      dinner: { items: ['Khichuri', 'Chicken Curry', 'Salad'] },
      createdBy: manager._id
    },
    { upsert: true, new: true }
  );

  await Notice.findOneAndUpdate(
    { mess: mess._id, title: 'Monthly payment reminder' },
    {
      mess: mess._id,
      title: 'Monthly payment reminder',
      body: 'Please submit this month payment before the 10th.',
      audience: 'members',
      priority: 'high',
      pinned: true,
      publishedBy: manager._id
    },
    { upsert: true, new: true }
  );

  await Complaint.findOneAndUpdate(
    { mess: mess._id, member: members[2]._id, subject: 'Kitchen cleaning schedule' },
    {
      mess: mess._id,
      member: members[2]._id,
      category: 'cleanliness',
      subject: 'Kitchen cleaning schedule',
      description: 'Kitchen cleaning needs stricter weekly follow-up.',
      status: 'in_review',
      priority: 'normal',
      assignedTo: manager._id
    },
    { upsert: true, new: true }
  );

  await Setting.findOneAndUpdate(
    { scope: 'mess', mess: mess._id, key: 'paymentNumbers' },
    {
      scope: 'mess',
      mess: mess._id,
      key: 'paymentNumbers',
      value: {
        bkash: '+8801711000000',
        nagad: '+8801811000000',
        rocket: '+8801911000000'
      },
      updatedBy: manager._id
    },
    { upsert: true, new: true }
  );

  const summary = await buildMonthlySummary({ mess: mess._id, month });
  await Report.findOneAndUpdate(
    { mess: mess._id, type: 'monthly', 'period.month': month },
    {
      mess: mess._id,
      type: 'monthly',
      period: { month },
      data: summary,
      generatedBy: manager._id
    },
    { upsert: true, new: true }
  );

  await ActivityLog.create({
    actor: admin._id,
    mess: mess._id,
    action: 'seed.run',
    entity: 'system',
    description: 'Demo data seeded'
  });

  console.log('Seed complete');
  console.table([
    { role: 'Super Admin', email: 'admin@mess.test', password: 'Password123!' },
    { role: 'Manager', email: 'manager@mess.test', password: 'Password123!' },
    { role: 'Member', email: 'karim@mess.test', password: 'Password123!' }
  ]);
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
