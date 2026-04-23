import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <p className="text-sm font-semibold mb-2">Marcus Marto Andersen</p>
          <p className="text-sm text-gray-500 leading-relaxed">
            Web &amp; graphic designer based in Norway.<br />
            Available for freelance work.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Links</p>
          <ul className="space-y-2">
            <li>
              <Link href="/#projects" className="text-sm text-gray-600 hover:text-black transition-colors">
                Work
              </Link>
            </li>
            <li>
              <Link href="/#contact" className="text-sm text-gray-600 hover:text-black transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Get in touch</p>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:hello@marto.no"
                className="text-sm text-gray-600 hover:text-black transition-colors"
              >
                hello@marto.no
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/marcusmarto"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 hover:text-black transition-colors"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/marcusmarto"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-600 hover:text-black transition-colors"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-black/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <p className="text-xs text-gray-400">© {year} Marcus Marto Andersen</p>
          <p className="text-xs text-gray-400">marto.no</p>
        </div>
      </div>
    </footer>
  );
}
