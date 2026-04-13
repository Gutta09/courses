import { NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongoose';
import User from '@/models/User';
import UserProfile from '@/models/UserProfile';

export async function POST(request: Request) {
  try {
    const { email, password, firstName, lastName } = await request.json();
    const normalizedEmail = email?.trim()?.toLowerCase();

    if (!normalizedEmail || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    if (!firstName?.trim() || !lastName?.trim()) {
      return NextResponse.json({ error: 'First name and last name are required' }, { status: 400 });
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
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      passwordHash,
    });

    // Create default UserProfile
    try {
      await UserProfile.updateOne({
        userId: String(user._id),
      }, {
        $setOnInsert: {
          userId: String(user._id),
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
        id: String(user._id),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        name: user.name,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('E11000')) {
      return NextResponse.json({ error: 'User already exists' }, { status: 409 });
    }

    if (error instanceof Error && error.message.includes('Missing MONGODB_URI')) {
      return NextResponse.json(
        { error: 'Server DB config missing. Add MONGODB_URI in .env.local' },
        { status: 500 }
      );
    }

    if (error instanceof Error && /MongooseServerSelectionError|ECONNREFUSED|ENOTFOUND/i.test(error.message)) {
      return NextResponse.json(
        { error: 'Cannot connect to MongoDB. Check MONGODB_URI and database status.' },
        { status: 500 }
      );
    }

    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Failed to register user' }, { status: 500 });
  }
}
