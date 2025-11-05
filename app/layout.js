import './globals.css';

export const metadata = {
  title: 'Cat?logo Editorial Pro | PromeChi',
  description: 'Cat?logo de productos de PromeChi con estilo editorial profesional.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="bg-[#f8f5f0] text-zinc-900 antialiased">
        <div className="min-h-dvh flex flex-col">
          <header className="border-b border-zinc-200/70 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40 sticky top-0 z-40">
            <div className="mx-auto max-w-7xl px-6 py-4 flex items-baseline justify-between">
              <h1 className="font-display text-2xl md:text-3xl tracking-tight">Cat?logo Editorial Pro</h1>
              <nav className="text-sm text-zinc-600">
                <a href="#catalogo" className="hover:text-zinc-900 transition">Cat?logo</a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-zinc-200/70 bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/40">
            <div className="mx-auto max-w-7xl px-6 py-8 text-xs text-zinc-600 flex items-center justify-between">
              <p>
                Datos obtenidos en vivo desde <a className="underline hover:text-zinc-900" href="https://www.promechi.com/tienda" target="_blank">PromeChi</a>. No oficial.
              </p>
              <p>? {new Date().getFullYear()} Cat?logo editorial</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
