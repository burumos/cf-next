import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        loginId: {
          type: "text",
          label: "ID",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "*****",
        },
      },
      authorize: async (credentials, request) => {
        const inputId = credentials?.loginId;
        const inputPassword = credentials?.password;
        const envLoginId = process.env.AUTH_USER;
        const envHashedPassword = process.env.AUTH_PASSWORD;

        // 1. 基本的な型とIDの検証
        if (
          typeof inputId !== "string" ||
          typeof inputPassword !== "string" ||
          inputId !== envLoginId // IDが一致しない場合は直ちに失敗
        ) {
          return null;
        }

        // 2. パスワードのハッシュ比較
        // 環境変数が設定されていない場合（または空の場合）も失敗させる
        if (!envHashedPassword) {
          return null;
        }

        // 3. bcrypt.compare() は成功したら true を返す
        const passwordsMatch = await bcrypt.compare(
          inputPassword,
          atob(envHashedPassword)
        );

        if (passwordsMatch) {
          // 認証成功
          return { id: inputId, name: inputId };
        }

        // パスワードが一致しない場合は認証失敗
        return null;
      },
    }),
  ],
});

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}