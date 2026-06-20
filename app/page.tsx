import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full bg-white shadow-2xl rounded-3xl p-10 text-center">
        <p className="uppercase tracking-[0.35em] text-rose-500 font-semibold">
          80 Years of Love
        </p>

        <h1 className="text-6xl font-bold text-gray-800 mt-6">
          Happy 80th Birthday Lyssa
        </h1>

        <h2 className="text-3xl text-rose-600 mt-3">
          Celebrating 80 Amazing Years of Love
        </h2>

        <p className="mt-8 text-xl text-gray-600 leading-8">
          Welcome to Lyssa&apos;s Memory Book.
        </p>

        <p className="mt-6 text-xl text-gray-600 leading-8">
          Today, we gather to celebrate a remarkable life filled with love,
          laughter, faith, friendship, and unforgettable moments. Thank you for
          helping us preserve these memories so future generations can
          experience the beautiful legacy Lyssa has created.
        </p>

        <p className="mt-6 text-xl text-gray-600 leading-8">
          Every photo, every story, every smile, and every heartfelt message
          shared today becomes part of a living keepsake that our family will
          treasure for generations to come.
        </p>

        <div className="mt-12 grid gap-5">
          <Link
            href="/share"
            className="rounded-2xl bg-rose-600 py-4 text-white text-xl font-semibold hover:bg-rose-700 transition"
          >
            ❤️ Share a Memory
          </Link>

          <Link
            href="/wall"
            className="rounded-2xl border-2 border-rose-600 py-4 text-rose-600 text-xl font-semibold hover:bg-rose-50 transition"
          >
            📖 View Memory Wall
          </Link>

          <Link
            href="/map"
            className="rounded-2xl border-2 border-gray-300 py-4 text-gray-700 text-xl font-semibold hover:bg-gray-100 transition"
          >
            🌍 Explore Memory Map
          </Link>
        </div>

        <div className="mt-14 border-t pt-8">
          <p className="italic text-gray-500 text-lg">
            &quot;Every life leaves footprints. Every memory tells a story.
            Every heart deserves to be remembered.&quot;
          </p>
        </div>
      </div>
    </main>
  );
}