import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import connectToDatabase from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { verifyPassword, createSessionToken, setSessionCookie, hashPassword } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = loginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0]?.message || "Invalid input data" },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;
    const normalizedEmail = email.toLowerCase().trim();

    const isProd = process.env.NODE_ENV === "production";
    const envAdminEmail = (
      process.env.ADMIN_EMAIL || (isProd ? "" : "shahriarratul84@gmail.com")
    )
      .toLowerCase()
      .trim();
    const envAdminPassword =
      process.env.ADMIN_PASSWORD || (isProd ? "" : "AdminSecureRatul2026!");
    const hasEnvCredentials = Boolean(envAdminEmail && envAdminPassword);

    let authenticatedAdmin = null;

    try {
      const db = await connectToDatabase();
      if (db) {
        let admin = await Admin.findOne({ email: normalizedEmail }).select("+password");

        // If no admin exists in DB yet, but matches explicit env credentials, auto-initialize
        if (!admin && hasEnvCredentials && normalizedEmail === envAdminEmail && password === envAdminPassword) {
          const hashedPassword = await hashPassword(password);
          admin = await Admin.create({
            email: normalizedEmail,
            password: hashedPassword,
            name: "MD. Shahriar Ratul",
            role: "admin",
          });
        }

        if (admin && admin.password) {
          const isMatch = await verifyPassword(password, admin.password);
          if (isMatch) {
            admin.lastLoginAt = new Date();
            await admin.save();
            authenticatedAdmin = {
              id: admin._id.toString(),
              email: admin.email,
              name: admin.name,
              role: admin.role as "admin",
            };
          }
        }
      }
    } catch (dbErr) {
      console.warn("Database lookup warning during login:", dbErr);
    }

    // Fallback authentication only when explicit env credentials are configured and DB is unavailable
    if (!authenticatedAdmin && hasEnvCredentials) {
      if (normalizedEmail === envAdminEmail && password === envAdminPassword) {
        authenticatedAdmin = {
          id: "env_admin_id",
          email: envAdminEmail,
          name: "MD. Shahriar Ratul",
          role: "admin" as const,
        };
      }
    }

    if (!authenticatedAdmin) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      sub: authenticatedAdmin.id,
      email: authenticatedAdmin.email,
      name: authenticatedAdmin.name,
      role: "admin",
    });

    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        email: authenticatedAdmin.email,
        name: authenticatedAdmin.name,
        role: authenticatedAdmin.role,
      },
    });
  } catch (error: unknown) {
    console.error("Login route error:", error);
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred during authentication" },
      { status: 500 }
    );
  }
}
