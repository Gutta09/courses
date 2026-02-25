import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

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

    // Update user basic info
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: data.name,
        email: data.email,
      },
    });

    // Update or create user profile
    const updatedProfile = await prisma.userProfile.upsert({
      where: { userId: session.user.id },
      update: {
        institution: data.institution || null,
        major: data.major || null,
        location: data.location || null,
        graduation_year: data.graduation_year || null,
        phone: data.phone || null,
        bio: data.bio || null,
      },
      create: {
        userId: session.user.id,
        institution: data.institution || null,
        major: data.major || null,
        location: data.location || null,
        graduation_year: data.graduation_year || null,
        phone: data.phone || null,
        bio: data.bio || null,
        preferredLanguages: [],
        preferredTopics: [],
        trackPreference: 'beginner',
      },
    });

    return NextResponse.json(
      {
        message: 'Profile updated successfully',
        user: updatedUser,
        profile: updatedProfile,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
