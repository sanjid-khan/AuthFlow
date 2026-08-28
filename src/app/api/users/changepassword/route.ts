import { connect } from "@/src/dbConfig/dbConfiq";
import User from "@/src/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { getDataFromToken } from "@/src/helpers/getDataFromToken";

export async function POST(request: NextRequest) {
  try {
    await connect();

    const { oldPassword, newPassword } = await request.json();

    // Validation
    if (!oldPassword || !newPassword) {
      return NextResponse.json(
        { error: "Both old and new passwords are required" },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters" },
        { status: 400 }
      );
    }

    //  raw check 
    if (oldPassword === newPassword) {
      return NextResponse.json(
        { error: "New password cannot be the same as old password" },
        { status: 400 }
      );
    }

    
    let userId;
    try {
      userId = getDataFromToken(request);
    } catch {
      return NextResponse.json(
        { error: "Unauthorized. Please login again" },
        { status: 401 }
      );
    }

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    
    const validPassword = await bcryptjs.compare(oldPassword, user.password);
    if (!validPassword) {
      return NextResponse.json(
        { error: "Invalid old password" },
        { status: 400 }
      );
    }

   
    const salt = await bcryptjs.genSalt(10);
    user.password = await bcryptjs.hash(newPassword, salt);

    await user.save();

    return NextResponse.json({
      message: "Password changed successfully",
      success: true,
    });

  } catch (error: any) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
