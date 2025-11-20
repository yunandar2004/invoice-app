import { Toaster } from "sonner";
import "./style/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={` antialiased`} cz-shortcut-listen="true">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
