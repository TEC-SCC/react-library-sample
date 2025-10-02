import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-indigo-50 to-indigo-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl mx-auto">
        <section className="grid gap-8 sm:grid-cols-2">
          <Link
            href="/library/login"
            className="group relative rounded-2xl bg-white/80 backdrop-blur shadow-xl ring-1 ring-black/5 border border-gray-100 p-8 flex flex-col transition hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 font-semibold text-lg">
                Lib
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              ライブラリ ログイン
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              zod + React Hook Form による型安全なフォーム実装例です。
            </p>
            <span className="mt-auto inline-flex items-center text-indigo-600 font-medium text-sm group-hover:underline">
              進む →
            </span>
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-indigo-100/40 to-blue-100/40 pointer-events-none" />
          </Link>
          <Link
            href="/self/login"
            className="group relative rounded-2xl bg-white/80 backdrop-blur shadow-xl ring-1 ring-black/5 border border-gray-100 p-8 flex flex-col transition hover:shadow-2xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            <div className="mb-4">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 font-semibold text-lg">
                Self
              </div>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Self ログイン</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              独自バリデーション/状態管理のシンプル実装例です。
            </p>
            <span className="mt-auto inline-flex items-center text-indigo-600 font-medium text-sm group-hover:underline">
              進む →
            </span>
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-indigo-100/40 to-blue-100/40 pointer-events-none" />
          </Link>
        </section>
      </div>
    </main>
  );
}
