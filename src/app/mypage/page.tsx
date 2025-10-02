"use client";
import { useQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";

export default function MyPage() {
  // 要素の位置を監視するためのカスタムフック
  const { inView, ref } = useInView({
    // 特定の要素が半分画面に入った時に発火
    threshold: 0.5,
    // 一度だけinViewをtrueに
    triggerOnce: true,
  });
  
  // query処理(GET)の状態を管理するためのカスタムフック
  const { data, isPending } = useQuery({
    queryKey: ["usage"],
    // 3秒後に100000を返す(APIのモック)
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      return 100000;
    },
    // 初期レンダリング時に実行されず、inViewがtrueになった時のみ実行
    enabled: inView,
  });

  return (
    <div className="w-full py-20 flex justify-center">
      <div className="flex flex-col gap-10">
        <div className="h-80 w-7xl flex gap-10">
          <div className="flex flex-col gap-2 flex-1 py-2">
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
          </div>
          <div className="w-lg h-48 bg-gray-300 rounded-md" />
        </div>
        <div className="h-80 w-7xl flex gap-10">
          <div className="flex flex-col gap-2 flex-1 py-2">
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
          </div>
          <div className="w-lg h-48 bg-gray-300 rounded-md" />
        </div>
        <div className="h-80 w-7xl flex gap-10">
          <div className="flex flex-col gap-2 flex-1 py-2">
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
            <div className="bg-gray-300 h-4 rounded-full" />
          </div>
          <div className="w-lg h-48 bg-gray-300 rounded-md" />
        </div>
        {/* この要素が画面内に入ったらinViewがtrueになる */}
        <div className="flex flex-col" ref={ref}>
          <div className="border border-gray-300 rounded-t-md h-40 w-3xl flex p-10 justify-between border-b-0">
            <div className="flex gap-2 items-end h-fit">
              {isPending ? (
                <div className="bg-green-300 h-8 w-30 rounded-full animate-pulse" />
              ) : (
                <>
                {/* isPendingがfalseの場合、dataがundefinedにならない */}
                  <span className="text-2xl text-gray-500">{data}</span>
                  <span className="text-md text-gray-500">円</span>
                </>
              )}
            </div>

            <div className="flex flex-col px-10 gap-2">
              <div className="flex gap-1">
                <div className="bg-gray-300 h-10 w-32 rounded-l-full" />
                <div className="bg-gray-300 h-10 w-32 rounded-r-full" />
              </div>
            </div>
          </div>
          <div className="h-10 rounded-b-md border border-t-0 border-gray-300 w-3xl bg-gray-200"></div>
        </div>
      </div>
    </div>
  );
}
