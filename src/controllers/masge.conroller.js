import Message from '../models/Message.js';
import User from '../models/User.js';

const sendMessage = async (req, res) => {
    const { username } = req.params;
    const { content } = req.body;

    if (!content) {
        return res.status(400).json({ message: 'الرجاء كتابة محتوى الرسالة' });
    }

    const recipient = await User.findOne({ sarahaLink: username });

    if (!recipient) {
        return res.status(404).json({ message: 'المستخدم غير موجود' });
    }

    const message = await Message.create({
        recipient: recipient._id,
        content,
    });

    res.status(201).json({ message: "done" });
};

const getUserMessages = async (req, res) => {
    const messages = await Message.find({ recipient: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json(messages);
};

export { sendMessage, getUserMessages };