import { connect } from "@/dbConfig/dbConfig";
import { NextResponse, NextRequest } from "next/server";
import User from "@/model/userModel";

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { token } = reqBody;
    console.log(token);

    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        {
          error: "Invaild token",
        },
        { status: 400 }
      );
    }

    console.log(user);

    user.isVerified = true;
    user.verifyToken = null;
    user.verifyTokenExpiry = null;
    await user.save();

    return NextResponse.json({
      message: "Email is Verified successfully",
      success: true,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 }
    );
  }
}
// import { connect } from "@/dbConfig/dbConfig";
// import { NextResponse, NextRequest } from "next/server";
// import User from "@/model/userModel";
// import bcryptjs from "bcryptjs";

// connect();

// export async function POST(request: NextRequest) {
//   try {
//     const reqBody = await request.json();
//     const { token } = reqBody;
//     console.log("Received token:", token);

//     const user = await User.findOne({
//       verifyTokenExpiry: { $gt: Date.now() },
//     });

//     if (!user) {
//       return NextResponse.json(
//         { error: "Invalid or expired token" },
//         { status: 400 }
//       );
//     }

//     // Compare plain token from URL with hashed token in DB
//     const isMatch = await bcryptjs.compare(token, user.verifyToken);
//     if (!isMatch) {
//       return NextResponse.json({ error: "Invalid token" }, { status: 400 });
//     }

//     // Mark verified
//     user.isVerified = true;
//     user.verifyToken = null;
//     user.verifyTokenExpiry = null;
//     await user.save();

//     return NextResponse.json({
//       message: "Email verified successfully",
//       success: true,
//     });
//   } catch (error: any) {
//     console.error("Verification error:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }
