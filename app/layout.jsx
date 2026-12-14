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
    default: "An Tâm | Chăm sóc sức khỏe tận tâm",
    template: "%s | An Tâm",
  },
  description:
    "Trung tâm Y khoa An Tâm đồng hành cùng bạn với đội ngũ bác sĩ tận tâm, kiến thức sức khỏe hữu ích và dịch vụ đặt lịch khám thuận tiện.",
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
