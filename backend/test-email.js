import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const testEmail = async () => {
    console.log('Testing email configuration...');
    console.log('Email User:', process.env.EMAIL_USER);
    console.log('Email Pass exists:', !!process.env.EMAIL_PASS);
    
    // Check if credentials exist
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('‚ùå Email credentials not found in .env file');
        console.log('Please add EMAIL_USER and EMAIL_PASS to your .env file');
        return;
    }
    
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
    
    try {
        await transporter.verify();
        console.log('‚úÖ Email configuration is correct!');
        
        const info = await transporter.sendMail({
            from: `"Library System" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            subject: 'Test Email - Library Management System',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: #8B4513;">Email Test Successful!</h2>
                    <p>Your Library Management System email is working correctly.</p>
                    <p>This is a test email to confirm your email setup.</p>
                    <hr>
                    <p style="color: #666; font-size: 12px;">Library Management System</p>
                </div>
            `
        });
        
        console.log('‚úÖ Test email sent! Check your inbox:', process.env.EMAIL_USER);
        console.log('Message ID:', info.messageId);
        
    } catch (error) {
        console.error('‚ùå Email configuration failed:', error.message);
        if (error.message.includes('Invalid login')) {
            console.log('\nÌ≤° How to fix:');
            console.log('1. Go to https://myaccount.google.com/apppasswords');
            console.log('2. Sign in with your email');
            console.log('3. Select "Mail" and "Windows Computer"');
            console.log('4. Click Generate');
            console.log('5. Copy the 16-character password');
            console.log('6. Update EMAIL_PASS in your .env file');
        }
    }
};

testEmail();
