import nodemailer from 'nodemailer';

class OTPService {
    constructor() {
        this.otpStore = new Map();
        
        // Configure email transporter
        this.transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
            port: parseInt(process.env.EMAIL_PORT) || 587,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
    }

    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    async sendEmailOTP(email) {
        const otp = this.generateOTP();
        const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes
        
        this.otpStore.set(email, { otp, expiresAt, verified: false });
        
        const mailOptions = {
            from: `"Library Management" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Verify Your Email - Library Management System',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px;">
                    <h2 style="color: #8B4513;">Email Verification</h2>
                    <p>Your verification code is:</p>
                    <div style="background: #f0f0f0; padding: 15px; text-align: center; font-size: 32px; font-weight: bold;">
                        ${otp}
                    </div>
                    <p>This code expires in 5 minutes.</p>
                </div>
            `
        };
        
        const info = await this.transporter.sendMail(mailOptions);
        console.log('Email sent preview:', nodemailer.getTestMessageUrl(info));
        
        return { success: true, message: 'OTP sent to email', previewUrl: nodemailer.getTestMessageUrl(info) };
    }

    async sendSMSOTP(phone) {
        // For now, just return success (SMS not implemented yet)
        const otp = this.generateOTP();
        const expiresAt = Date.now() + 5 * 60 * 1000;
        this.otpStore.set(phone, { otp, expiresAt, verified: false });
        
        console.log(`SMS OTP for ${phone}: ${otp} (SMS not configured yet)`);
        return { success: true, message: 'OTP would be sent via SMS' };
    }

    verifyOTP(identifier, otp) {
        const stored = this.otpStore.get(identifier);
        
        if (!stored) {
            return { success: false, message: 'OTP not found' };
        }
        
        if (stored.expiresAt < Date.now()) {
            this.otpStore.delete(identifier);
            return { success: false, message: 'OTP has expired' };
        }
        
        if (stored.otp !== otp) {
            return { success: false, message: 'Invalid OTP' };
        }
        
        stored.verified = true;
        this.otpStore.set(identifier, stored);
        
        return { success: true, message: 'OTP verified successfully' };
    }

    isVerified(identifier) {
        const stored = this.otpStore.get(identifier);
        return stored?.verified || false;
    }

    clearOTP(identifier) {
        this.otpStore.delete(identifier);
    }
}

export default new OTPService();
