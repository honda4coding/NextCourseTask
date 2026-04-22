import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

const hasGithubConfig = process.env.GITHUB_ID && process.env.GITHUB_ID !== "your_github_client_id_here";
const hasGoogleConfig = process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_ID !== "your_google_client_id_here";

if (!hasGithubConfig) {
  console.warn("⚠️ GitHub OAuth is NOT configured. Please fill in GITHUB_ID and GITHUB_SECRET in .env.local");
}
if (!hasGoogleConfig) {
  console.warn("⚠️ Google OAuth is NOT configured. Please fill in GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local");
}

const providers = [
  CredentialsProvider({
    name: "Demo Account",
    credentials: {
      email: { label: "Email", type: "email", placeholder: "demo@example.com" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials) {
      if (credentials?.email === "demo@test.com" && credentials?.password === "password123") {
        return {
          id: "1",
          name: "Demo User",
          email: credentials.email,
          image: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo"
        };
      }
      throw new Error("Invalid email or password");
    }
  }),
];

if (hasGithubConfig) {
  providers.push(
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
      allowDangerousEmailAccountLinking: true,
    })
  );
}

if (hasGoogleConfig) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    })
  );
}

export const authOptions = {
  debug: process.env.NEXTAUTH_DEBUG === "true",
  providers,
  callbacks: {
    async session({ session, token, user }) {
      if (session?.user) {
        session.user.id = token.sub;
      }
      return session;
    },
    async signIn({ user, account, profile, email, credentials }) {
      return true;
    },
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
