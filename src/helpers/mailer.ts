import nodemailer from 'nodemailer';
import crypto from 'crypto';
import User from '../models/userModel';

export const sendEmail = async ({ email, emailType, userId }: any) => {
    try {
       
        const rawToken = crypto.randomBytes(32).toString('hex');

        if (emailType === 'VERIFY') {
            await User.findByIdAndUpdate(userId, {
                verifyToken: rawToken,
                verifyTokenExpiry: Date.now() + 3600000
            });
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, {
                forgotPasswordToken: rawToken,
                forgotPasswordTokenExpiry: Date.now() + 3600000
            });
        }

        const transport = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: Number(process.env.MAIL_PORT),
            auth: {
                user: process.env.MAILTRAP_USER,
                pass: process.env.MAILTRAP_PASS
            }
        });

       
        const actionUrl = `${process.env.DOMAIN}/${
            emailType === "VERIFY" ? "verifyemail" : "resetpassword"
        }?token=${rawToken}`;

        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html: `
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 20px auto; padding: 40px; border: 1px solid #f0f0f0; border-radius: 24px; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                    <div style="text-align: center; margin-bottom: 30px;">
                        <div style="display: inline-block; width: 50px; height: 50px; background-color: #6d28d9; border-radius: 14px; line-height: 50px; color: white; font-size: 24px; font-weight: bold;">
                            ${emailType === "VERIFY" ? "✓" : "↻"}
                        </div>
                    </div>
                    
                    <h2 style="color: #1a1a1a; text-align: center; font-size: 24px; margin-bottom: 10px;">
                        ${emailType === "VERIFY" ? "Confirm Your Email" : "Reset Your Password"}
                    </h2>
                    
                    <p style="font-size: 16px; color: #666; text-align: center; line-height: 1.6; margin-bottom: 30px;">
                        ${emailType === "VERIFY" 
                            ? "Welcome! We're excited to have you. Please click the button below to verify your account." 
                            : "We received a request to reset your password. If you didn't request this, simply ignore this email."
                        }
                    </p>
                    
                    <div style="text-align: center; margin: 35px 0;">
                        <a href="${actionUrl}" 
                           style="background-color: #6d28d9; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 12px; font-weight: 600; font-size: 16px; display: inline-block;">
                            ${emailType === "VERIFY" ? "Verify Email" : "Reset Password"}
                        </a>
                    </div>
                    
                    <div style="background-color: #f9f9fb; padding: 20px; border-radius: 12px; margin-top: 30px;">
                        <p style="font-size: 13px; color: #888; margin: 0; text-align: center;">
                            This secure link will expire in <strong>1 hour</strong>.
                        </p>
                    </div>

                    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; text-align: center;">
                        <p style="font-size: 12px; color: #b0b0b0; line-height: 1.5;">
                            If the button doesn't work, copy and paste this URL into your browser:<br/>
                            <a href="${actionUrl}" style="color: #6d28d9; word-break: break-all;">${actionUrl}</a>
                        </p>
                    </div>
                </div>
            `
        };

        const mailResponse = await transport.sendMail(mailOptions);
        return mailResponse;

    } catch (error: any) {
        throw new Error(error.message);
    }
}