import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { handle } from "hono/vercel"
import z from "zod";

// スキーマを定義
export const FormSchema = z.object({
  id: z
    .string()
    // 宣言的なバリデーションロジック定義
    .min(1, "IDを入力してください")
    .min(3, "IDは3文字以上で入力してください")
    .max(20, "IDは20文字以内で入力してください")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "IDは英数字、アンダースコア、ハイフンのみ使用可能です"
    ),
  password: z
    .string()
    .min(1, "パスワードを入力してください")
    .min(6, "パスワードは6文字以上で入力してください")
    .max(100, "パスワードは100文字以内で入力してください"),
});

const app = new Hono()
  .basePath("/api")
  // BFFで受け取る値のスキーマを定義
  // これにより自動バリデーション & APIルートの型安全性向上
  .post("/login", zValidator("json", FormSchema), async c => {
    const data = c.req.valid("json")

    if (data.id === "user" && data.password === "password")
      return c.json({ isSuccess: true }, 200)
    return c.json({ isSuccess: false, message: "IDまたはパスワードが間違っています。" }, 200)
  })

export const GET = handle(app)
export const POST = handle(app)

// Honoアプリの型をexport
export type AppType = typeof app