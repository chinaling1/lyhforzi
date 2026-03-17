import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: string;
      locale: string;
      timezone: string;
    } & DefaultSession['user'];
  }

  interface User {
    role: string;
    locale: string;
    timezone: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: string;
    locale: string;
    timezone: string;
  }
}