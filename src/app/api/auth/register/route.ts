import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongoose';
import User from '@/models/User';
import UserProfile from '@/models/UserProfile';

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();
    const normalizedEmail = email?.trim()?.toLowerCase();

    if (!normalizedEmail || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    await connectToDatabase();

    const existing = await User.findOne({ email: normalizedEmail }).lean();
    if (existing) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 });
    }

    const passwordHash = await hash(password, 12);

    const user = await User.create({
      email: normalizedEmail,
      name: name?.trim() || null,
      passwordHash,
    });

    // Create default UserProfile
    try {
      await UserProfile.updateOne({
        userId: user._id.toString(),
      }, {
        $setOnInsert: {
          userId: user._id.toString(),
          preferredLanguages: [],
          preferredTopics: [],
          trackPreference: 'beginner',
        },
      }, {
        upsert: true,
      });
    } catch (profileError) {
      console.error('Error creating user profile:', profileError);
      // Don't fail the registration if profile creation fails
    }

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('E11000')) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 });
    }

    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Failed to register user' }, { status: 500 });
  }
}
