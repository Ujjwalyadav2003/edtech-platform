
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.MAIL_PORT) || 465,
    secure: Number(process.env.MAIL_PORT || 465) === 465,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
    },
});

const mailSender = async (email, title, body) => {
    try {
        await transporter.verify();

        const info = await transporter.sendMail({
            from: `StudyNotion <${process.env.MAIL_USER}>`,
            to: email,
            subject: title,
            html: body,
        });

        console.log("Email sent successfully:", info.messageId);
        return info;

    } catch (error) {
        console.error("Email Error:", error);
        throw error;
    }
};

module.exports = mailSender;
