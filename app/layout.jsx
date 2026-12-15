import { Geist, Geist_Mono } from "next/font/google";
import MuiProvider from "../components/mui-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Trung tâm Y tế huyện Hương Sơn",
    template: "%s | Trung tâm Y tế huyện Hương Sơn",
  },
  description:
    "Trung tâm Y tế huyện Hương Sơn cung cấp thông tin y tế, kiến thức sức khỏe và dịch vụ đặt lịch khám trực tuyến.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <MuiProvider>{children}</MuiProvider>
      </body>
    </html>
  );
}
