import { connect } from "@/src/dbConfig/dbConfiq";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";


export async function POST(request: NextRequest) {
  try {
    await connect();

    const { token } = await request.json();
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Token is required" },
        { status: 400 }
      );
    }

    const normalizedToken = token.trim();

    const user = await User.findOne({
      verifyToken: normalizedToken,
      verifyTokenExpiry: { $gt: Date.now() }
    });


    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired token" },
        { status: 400 }
      );
    }


    if (user.isVerified) {
      return NextResponse.json({
        success: true,
        message: "Email already verified"
      });
    }


    user.isVerified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;

    await user.save();


    return NextResponse.json({
      success: true,
      message: "Email verified successfully"
    });

  } 
  
  catch (error: any) {
    console.error("Email verification error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong" },
      { status: 500 }
    );
  }
}