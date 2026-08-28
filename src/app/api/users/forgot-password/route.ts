import { connect } from "@/src/dbConfig/dbConfiq";
import User from "@/src/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/src/helpers/mailer";


export async function POST(request: NextRequest) {
  try {
    await connect();

    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    
    if (user) {
      try {
        await sendEmail({ email: normalizedEmail, emailType: "RESET", userId: user._id });
      } catch (err) {
        console.error("Reset email failed:", err);
      }
    }

    return NextResponse.json({
      message: "If this email is registered, a reset link has been sent",
      success: true
    });

  } catch (error: any) {
    console.error("Forgot password error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
