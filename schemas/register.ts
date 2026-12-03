import { z } from "zod";

export const registerSchema = z.object(
    {
        name: z.string().trim().min(1, "名前を入力をしてください"),
        email: z.email("正しいメールアドレス形式で入力してください"),
        password: z.string().trim().min(10, "10文字以上で入力してください").max(100, "100文字以内で入力してください"),
    }
)

export type RegisterFormValues = z.infer<typeof registerSchema>;