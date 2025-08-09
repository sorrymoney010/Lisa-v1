// app/layout.js

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-green-400 min-h-screen font-mono">
        <div className="container mx-auto p-4">{children}</div>
        <footer className="text-center text-sm mt-8 text-gray-600">© 2025 Lisa.ai</footer>
      </body>
    </html>
  );
}