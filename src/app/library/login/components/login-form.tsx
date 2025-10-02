"use client";
// バリデーションルールをBFFからimportすることでスキーマを共有(SSOT)
import { AppType, FormSchema } from "@/app/api/[[...routes]]/route";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { hc } from "hono/client";
import { AlertCircle, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import z from "zod";

// スキーマ(定数)を型に変換
type FormType = z.infer<typeof FormSchema>;

export const LoginForm = () => {
  //フォームの値、操作を一元管理
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    // スキーマに従ってデフォルト値を定義
    defaultValues: {
      id: "",
      password: "",
    },
    // スキーマからフォームの型を定義
    resolver: zodResolver(FormSchema),
    // バリデーションを「変更時」に実行
    mode: "onChange",
  });

  // ルーティングのためのカスタムフック
  const router = useRouter();

  //非同期処理を一元管理
  const { error, isPending, mutate } = useMutation({
    // mutateを実行時に呼び出される関数
    mutationFn: async (data: FormType) => {
      const client = hc<AppType>("/");
      const response = await client.api.login.$post({
        json: data,
      });

      if (!response.ok)
        throw new Error("不明なエラーが発生しました。もう一度お試しください。");

      return await response.json();
    },
    // mutationFn成功時に呼び出される関数
    // resultの型はmutationFnの戻り値
    // resultは { isSuccess: true } または { isSuccess: false, message: string }
    onSuccess: (result) => {
      if (result.isSuccess) {
        // /mypageに遷移
        return router.push("/mypage");
      }

      throw new Error(result.message);
    },
    // mutationFn、onSuccess失敗時に呼び出される関数
    onError: (error) => {
      // 単純なエラーの再スローではなく、独自のエラー処理の実装も可能
      throw error;
    },
  });

  // フォームの値を使ってmutateを呼び出す関数を定義
  const onSubmit = handleSubmit((data) => mutate(data));

  return (
    <div className="h-full w-lg flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-2xl rounded-2xl px-8 py-10 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">ログイン</h2>
          </div>
          {/* submitされた場合にonSubmitが呼び出され、非同期処理が走る */}
          <form className="space-y-6" onSubmit={onSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                <AlertCircle size={18} />
                <span className="text-sm">{error.message}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="id"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                ID
              </label>
              <input
                id="id"
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 bg-gray-50 hover:bg-white"
                placeholder="IDを入力してください"
                // idのフォームを管理するために必要なフィールドと関数をすべて提供
                {...register("id")}
              />
              {errors.id && (
                <span className="text-sm text-red-600">
                  {errors.id.message}
                </span>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                パスワード
              </label>
              <input
                id="password"
                type="password"
                {...register("password")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 bg-gray-50 hover:bg-white"
                placeholder="パスワードを入力してください"
              />
              {errors.password && (
                <span className="text-sm text-red-600">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transform transition duration-200 shadow-lg flex item-center justify-center"
            >
              {isPending ? <Loader className="animate-spin" /> : "ログイン"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
