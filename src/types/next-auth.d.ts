import 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      profile?: {
        institution?: string | null;
        bio?: string | null;
        phone?: string | null;
        location?: string | null;
        graduation_year?: string | null;
        major?: string | null;
      };
    };
  }
}
