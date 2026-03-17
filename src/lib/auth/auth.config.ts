import NextAuth, { type NextAuthOptions } from 'next-auth';
import { getServerSession } from 'next-auth/next';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';

// Mock adapter for development (will be replaced with Prisma when database is configured)
const MockAdapter = () => ({
  createUser: async (data: any) => ({ id: '1', ...data }),
  getUser: async (id: string) => ({ id }),
  getUserByEmail: async (email: string) => ({ id: '1', email }),
  updateUser: async (id: string, data: any) => ({ id, ...data }),
  deleteUser: async (id: string) => ({ id }),
  linkAccount: async (data: any) => data,
  unlinkAccount: async (providerAccountId: any) => providerAccountId,
  getSession: async (sessionToken: string) => ({ sessionToken, userId: '1' }),
  createSession: async (data: any) => data,
  updateSession: async (sessionToken: string, data: any) => ({ sessionToken, ...data }),
  deleteSession: async (sessionToken: string) => ({ sessionToken }),
  createVerificationToken: async (data: any) => data,
  useVerificationToken: async (identifier_token: any) => ({ identifier_token }),
});

export const authOptions: NextAuthOptions = {
  adapter: MockAdapter() as any,
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID ?? '',
      clientSecret: process.env.GITHUB_SECRET ?? '',
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    }),
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'name@example.com' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Mock user for development
        // In production, this would query the database
        const mockUser = {
          id: '1',
          name: 'Test User',
          email: 'test@example.com',
          // This is a bcrypt hash for 'password'
          password: '$2a$10$8K1p/aWq6Y9NRT4Z4qY4eOHaFYmGIUs5gRBnfKdXr3QgYJyW9.Wa2',
          role: 'USER',
          locale: 'zh',
          timezone: 'Asia/Shanghai'
        };

        // Check if email matches
        if (credentials.email !== mockUser.email) {
          return null;
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          mockUser.password
        );

        if (!isValid) {
          return null;
        }

        return {
          id: mockUser.id,
          name: mockUser.name,
          email: mockUser.email,
          role: mockUser.role,
          locale: mockUser.locale,
          timezone: mockUser.timezone,
        };
      }
    })
  ],
  callbacks: {
    async session({ session, user, token }) {
      if (session.user) {
        // For database strategy, user is available
        if (user) {
          session.user.id = user.id;
          (session.user as any).role = (user as any).role;
          (session.user as any).locale = (user as any).locale;
          (session.user as any).timezone = (user as any).timezone;
        }
        // For JWT strategy, token is available
        if (token) {
          session.user.id = token.id as string;
          (session.user as any).role = token.role as string;
          (session.user as any).locale = token.locale as string;
          (session.user as any).timezone = token.timezone as string;
        }
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.locale = (user as any).locale;
        token.timezone = (user as any).timezone;
      }
      return token;
    }
  },
  pages: {
    signIn: '/login',
    error: '/auth/error',
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'database',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
};

export async function getServerAuthSession() {
  return await getServerSession(authOptions);
}

export default NextAuth(authOptions);