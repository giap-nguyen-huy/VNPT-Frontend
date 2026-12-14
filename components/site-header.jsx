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

export default function SiteHeader() {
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
          <Link className="active" href="/">Trang chủ</Link>
          <Link href="/tin-tuc">Tin tức sức khỏe</Link>
          <Link href="/dat-lich-kham">Chuyên khoa</Link>
          <Link href="/dat-lich-kham">Về chúng tôi</Link>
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
