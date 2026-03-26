import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import User from '@/models/User';
import UserProfile from '@/models/UserProfile';

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    // Validate required fields
    if (!data.name || !data.email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Validate phone if provided
    if (data.phone) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      const phoneDigits = data.phone.replace(/\D/g, '');
      if (!phoneRegex.test(data.phone) || phoneDigits.length < 10) {
        return NextResponse.json({ error: 'Invalid phone number' }, { status: 400 });
      }
    }

    // Validate graduation year if provided
    if (data.graduation_year) {
      const year = parseInt(data.graduation_year);
      const currentYear = new Date().getFullYear();
      if (year < currentYear || year > currentYear + 10) {
        return NextResponse.json(
          { error: 'Graduation year must be between ' + currentYear + ' and ' + (currentYear + 10) },
          { status: 400 }
        );
      }
    }

    // Validate bio length
    if (data.bio && data.bio.length > 500) {
      return NextResponse.json({ error: 'Bio must be less than 500 characters' }, { status: 400 });
    }

    await connectToDatabase();

    const normalizedEmail = data.email.trim().toLowerCase();
    const duplicateEmailUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: session.user.id },
    }).lean();

    if (duplicateEmailUser) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }

    // Update user basic info
    const updatedUser = await User.findByIdAndUpdate(session.user.id, {
      name: data.name,
      email: normalizedEmail,
    }, {
      new: true,
      projection: { _id: 1, name: 1, email: 1 },
    });

    if (!updatedUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update or create user profile
    const updatedProfile = await UserProfile.findOneAndUpdate({
      userId: session.user.id,
    }, {
      $set: {
        institution: data.institution || null,
        major: data.major || null,
        location: data.location || null,
        graduation_year: data.graduation_year || null,
        phone: data.phone || null,
        bio: data.bio || null,
      },
      $setOnInsert: {
        userId: session.user.id,
        preferredLanguages: [],
        preferredTopics: [],
        trackPreference: 'beginner',
      },
    }, {
      new: true,
      upsert: true,
    });

    return NextResponse.json(
      {
        message: 'Profile updated successfully',
        user: {
          id: updatedUser._id.toString(),
          name: updatedUser.name,
          email: updatedUser.email,
        },
        profile: updatedProfile,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
