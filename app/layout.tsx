import type { Metadata } from "next";
import "./globals.css";
import { PageAnimateProvider } from "@/components/motion/PageAnimateProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://9intl.9hospital.com.cn"),
  title: {
    default: "上海交通大学医学院附属第九人民医院",
    template: "%s | 上海交通大学医学院附属第九人民医院",
  },
  description:
    "上海交通大学医学院附属第九人民医院国际医疗门户首页改版静态版本。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <PageAnimateProvider>{children}</PageAnimateProvider>
      </body>
    </html>
  );
}
