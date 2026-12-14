"use client";

import Link from "next/link";
import {
  AccessTime,
  ArrowForward,
  Favorite,
  LocationOnOutlined,
  PhoneInTalkOutlined,
} from "@mui/icons-material";
import { Button } from "@mui/material";
import { apiRequest } from "../lib/api";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../lib/query-keys";

export default function SiteHeader() {
  const homeQuery = useQuery({
    queryKey: queryKeys.home,
    queryFn: ({ signal }) => apiRequest("/home", { signal }),
  });
  const menus = (homeQuery.data?.menus || []).filter((item) => !item.parent_id);

  const navigation = menus.length
    ? menus
    : [
      { id: "home", title: "Trang chủ", url: "/" },
      { id: "news", title: "Tin tức sức khỏe", url: "/tin-tuc" },
      { id: "departments", title: "Chuyên khoa", url: "/dat-lich-kham" },
      { id: "about", title: "Về chúng tôi", url: "/dat-lich-kham" },
    ];

  return (
    <header className="site-header">
      <div className="topline">
        <div className="container topline-inner">
          <span><LocationOnOutlined fontSize="small" /> 25 Nguyễn Du, Hai Bà Trưng, Hà Nội</span>
          <div className="topline-right">
            <span><AccessTime fontSize="small" /> Thứ 2 – Thứ 7: 7:30 – 17:00</span>
            <a href="tel:19001234"><PhoneInTalkOutlined fontSize="small" /> 1900 1234</a>
          </div>
        </div>
      </div>
      <div className="container nav-row">
        <Link href="/" className="brand" aria-label="An Tâm - Trang chủ">
          <span className="brand-symbol"><Favorite /></span>
          <span className="brand-name">an tâm<span>.</span><small>TRUNG TÂM Y KHOA</small></span>
        </Link>
        <nav className="main-nav" aria-label="Điều hướng chính">
          {navigation.map((item) => <Link className={item.url === "/" ? "active" : ""} href={item.url || "/"} key={item.id}>{item.title}</Link>)}
          {homeQuery.isError && <span role="alert" className="nav-api-error">Không tải được menu: {homeQuery.error.message}</span>}
        </nav>
        <div className="nav-actions">
          <Button component={Link} href="/admin" className="admin-link">Quản trị</Button>
          <Button component={Link} href="/dat-lich-kham" variant="contained" endIcon={<ArrowForward />} className="button-primary nav-book">
            Đặt lịch khám
          </Button>
        </div>
      </div>
    </header>
  );
}
