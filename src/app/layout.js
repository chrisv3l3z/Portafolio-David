import "./globals.css";

export const metadata = {
  title: "David | Portafolio",
  description: "Portafolio futurista — David, desarrollador web",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
