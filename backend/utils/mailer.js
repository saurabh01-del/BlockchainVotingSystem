const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASS

    }

});

const sendOTPEmail = async (to, name, otp) => {

    const mailOptions = {

        from: process.env.EMAIL_USER,

        to,

        subject: "Blockchain Voting System - Login OTP",

        html: `
            <h2>Hello ${name},</h2>

            <p>Your OTP for Blockchain Voting System login is:</p>

            <h1 style="color:blue;">${otp}</h1>

            <p>This OTP is valid for <b>5 minutes</b>.</p>

            <br>

            <p>Regards,</p>
            <p><b>Blockchain Voting System</b></p>
        `

    };

    await transporter.sendMail(mailOptions);

};

module.exports = sendOTPEmail;