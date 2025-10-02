"use client";
import { AlertCircle, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const LoginForm = () => {
  //ID、パスワード、ローディング状態、エラーメッセージなどを自分で管理する必要がある
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    id?: string;
    password?: string;
  }>({});

  const router = useRouter();

  //バリデーションロジックを自分で定義する必要がある
  const validateId = (value: string) => {
    if (!value.trim()) {
      return "IDを入力してください";
    } else if (value.length < 3) {
      return "IDは3文字以上で入力してください";
    } else if (value.length > 20) {
      return "IDは20文字以内で入力してください";
    } else if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
      return "IDは英数字、アンダースコア、ハイフンのみ使用可能です";
    }
    return null;
  };

  const validatePassword = (value: string) => {
    if (!value.trim()) {
      return "パスワードを入力してください";
    } else if (value.length < 6) {
      return "パスワードは6文字以上で入力してください";
    } else if (value.length > 100) {
      return "パスワードは100文字以内で入力してください";
    }
    return null;
  };

  const validateFields = () => {
    const errors: { id?: string; password?: string } = {};

    const idError = validateId(id);
    const passwordError = validatePassword(password);

    if (idError) errors.id = idError;
    if (passwordError) errors.password = passwordError;

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // バリデーションチェック
    if (!validateFields()) {
      return;
    }

    setIsPending(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          password,
        }),
      });

      if (!response.ok)
        throw new Error();

      // APIのレスポンスがany型で型安全性がない
      const result = await response.json();

      if (result.isSuccess) {
        router.push("/mypage");
      } else {
        setErrorMessage(result.message);
      }
    } catch (error) {
      setErrorMessage("不明なエラーが発生しました。もう一度お試しください。");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="h-full w-lg flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-2xl rounded-2xl px-8 py-10 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">ログイン</h2>
          </div>

          <form className="space-y-6" onSubmit={onSubmit}>
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center space-x-2">
                <AlertCircle size={18} />
                <span className="text-sm">{errorMessage}</span>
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
                value={id}
                onChange={(e) => {
                  const value = e.target.value;
                  setId(value);
                  // リアルタイムバリデーション
                  const error = validateId(value);
                  setFieldErrors((prev) => ({
                    ...prev,
                    id: error || undefined,
                  }));
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 bg-gray-50 hover:bg-white ${
                  fieldErrors.id
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-indigo-500"
                }`}
                placeholder="IDを入力してください"
              />
              {fieldErrors.id && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.id}</p>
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
                value={password}
                onChange={(e) => {
                  const value = e.target.value;
                  setPassword(value);
                  // リアルタイムバリデーション
                  const error = validatePassword(value);
                  setFieldErrors((prev) => ({
                    ...prev,
                    password: error || undefined,
                  }));
                }}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition duration-200 text-gray-900 placeholder-gray-500 bg-gray-50 hover:bg-white ${
                  fieldErrors.password
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-indigo-500"
                }`}
                placeholder="パスワードを入力してください"
              />
              {fieldErrors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {fieldErrors.password}
                </p>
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
