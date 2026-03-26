import { compare } from 'bcryptjs';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GitHubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import { connectToDatabase } from './mongoose';
import User from '@/models/User';
import UserProfile from '@/models/UserProfile';

const providers: NextAuthOptions['providers'] = [
  CredentialsProvider({
    name: 'Email & Password',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) return null;
      await connectToDatabase();
      const normalizedEmail = credentials.email.trim().toLowerCase();
      const user = await User.findOne({ email: normalizedEmail }).lean();
      if (!user?.passwordHash) return null;
      const isValid = await compare(credentials.password, user.passwordHash);
      if (!isValid) return null;
      return { id: user._id.toString(), email: user.email, name: user.name };
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && !process.env.GOOGLE_CLIENT_ID.startsWith('your_')) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET && !process.env.GITHUB_CLIENT_ID.startsWith('your_')) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/auth/signin',
  },
  providers,
  callbacks: {
    async session({ session, token }) {
      try {
        if (session.user && token.sub) {
          session.user.id = token.sub;
          await connectToDatabase();
          // Fetch user profile data
          const userProfile = await UserProfile.findOne({ userId: token.sub }).lean();
          if (userProfile) {
            session.user.profile = {
              institution: userProfile.institution,
              bio: userProfile.bio,
              phone: userProfile.phone,
              location: userProfile.location,
              graduation_year: userProfile.graduation_year,
              major: userProfile.major,
            };
          }
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
      }
      return session;
    },
    async jwt({ token, user, account }) {
      if (account?.provider !== 'credentials' && user?.email) {
        await connectToDatabase();
        const normalizedEmail = user.email.trim().toLowerCase();
        let dbUser = await User.findOne({ email: normalizedEmail });

        if (!dbUser) {
          dbUser = await User.create({
            email: normalizedEmail,
            name: user.name || null,
            image: user.image || null,
            emailVerified: new Date(),
          });
        } else if (!dbUser.image && user.image) {
          dbUser.image = user.image;
          await dbUser.save();
        }

        token.sub = dbUser._id.toString();
      }

      if (user) {
        token.id = user.id;
      }

      if (!token.id && token.sub) {
        token.id = token.sub;
      }

      return token;
    },
  },
};
