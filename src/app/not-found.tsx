import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-32 text-center">
      <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">404</p>
      <h1 className="text-4xl font-semibold tracking-tight mb-6">Page not found</h1>
      <p className="text-gray-500 mb-10">This page doesn&apos;t exist or has been moved.</p>
      <Link
        href="/"
        className="px-8 py-3 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
