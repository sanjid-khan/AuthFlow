import { NextResponse } from "next/server";


export async function POST() {
  try {
    const response = NextResponse.json({
      message: "Logout successfully",
      success: true,
    });

    
    // Clear the JWT cookie
    response.cookies.set("token", "", {
      httpOnly: true, 
      secure: process.env.NODE_ENV === "production", 
      sameSite: "strict", 
      path: "/", 
      expires: new Date(0), 
    });

    return response;

  } catch (error: any) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { error: "Something went wrong while logging out" },
      { status: 500 }
    );
  }
}