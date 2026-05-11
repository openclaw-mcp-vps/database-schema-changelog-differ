import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SchemaLog — Auto-generate database migration changelogs",
  description: "Connect to staging/prod DBs, detect schema changes, and generate human-readable changelog entries automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eabf9417-56d6-4cf5-8dbf-59534c5fedcc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-mono">
        {children}
      </body>
    </html>
  );
}
