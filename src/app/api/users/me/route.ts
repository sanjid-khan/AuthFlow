import { getDataFromToken } from "@/src/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { connect } from "@/src/dbConfig/dbConfiq";


export async function GET(request: NextRequest) {
  try {
    await connect();

    let userId;
    try {
      userId = getDataFromToken(request);
    } catch {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Please login again" },
        { status: 401 }
      );
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "User found",
      data: user
    });

  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Something went wrong" },
      { status: 500 }
    );
  }
}