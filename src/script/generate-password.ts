// cliで実行し、パスワードのハッシュ値を生成するスクリプト
import { hashPassword } from "@/auth";

async function main() {
  const password = process.argv[2];
  if (!password) {
    console.error("Usage: tsx src/script/generate-password.ts <password>");
    process.exit(1);
  }
  const hashed = btoa(await hashPassword(password));
  console.log(`Hashed password: ${hashed}`);
}
main();
