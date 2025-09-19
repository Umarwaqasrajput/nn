export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>Golden Agency</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
            <a href="/help">Help</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Golden Agency | Designed with ✨ Gold Style</footer>
      </body>
    </html>
  )
}
