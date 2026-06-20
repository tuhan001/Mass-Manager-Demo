import { emitToMess, emitToUser } from '../config/socket.js';
import { sendEmail } from '../config/mailer.js';
import { Notification } from '../models/Notification.js';
import { User } from '../models/User.js';

export async function createNotification({
  user,
  mess,
  title,
  message,
  type = 'info',
  actionUrl,
  metadata = {},
  email = false
}) {
  const notification = await Notification.create({
    user,
    mess,
    title,
    message,
    type,
    actionUrl,
    metadata
  });

  emitToUser(user, 'notification:new', notification);

  if (email) {
    const recipient = await User.findById(user).select('email name preferences');
    if (recipient?.preferences?.emailNotifications !== false) {
      await sendEmail({
        to: recipient.email,
        subject: title,
        text: message,
        html: `<p>${message}</p>`
      });
    }
  }

  return notification;
}

export async function notifyMessMembers({ mess, title, message, type = 'info', actionUrl, metadata = {} }) {
  const users = await User.find({ mess, status: 'active' }).select('_id');
  const notifications = await Notification.insertMany(
    users.map((user) => ({
      user: user._id,
      mess,
      title,
      message,
      type,
      actionUrl,
      metadata
    }))
  );

  emitToMess(mess, 'notification:new', { title, message, type, actionUrl, metadata });
  return notifications;
}
