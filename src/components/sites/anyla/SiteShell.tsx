import Link from "next/link";
import { MapPin, Menu, Phone, Star } from "lucide-react";
import site from "@/data/site.json";
const nav = site.navigation;
const contact = site.contact;
export function Header() {
  return <header className="site-header"><div className="topbar"><span><MapPin size={14}/> {contact.address}</span><a href={`tel:${contact.phone}`}><Phone size={14}/> {contact.phoneDisplay}</a><span><Star size={14}/> {contact.rating}</span></div><div className="head-main"><Link href="/" className="brand"><img src="/images/logo_anyla-3fb20f.webp" alt="Anyla Sầm Sơn Hotels"/></Link><Link className="book" href="/phong-luu-tru/">ĐẶT PHÒNG</Link></div><nav className="main-nav">{nav.map(({label,href})=><Link href={href} key={href}>{label}</Link>)}</nav><details className="mobile-menu"><summary><Menu size={22}/> Menu</summary><div>{nav.map(({label,href})=><Link href={href} key={href}>{label}</Link>)}</div></details></header>;
}
export function Footer() { return <footer className="site-footer"><div><img src="/images/logo_anyla-3fb20f.webp" alt="Anyla Sầm Sơn Hotels"/><p>Trải nghiệm nghỉ dưỡng và dịch vụ đẳng cấp bên bờ biển Sầm Sơn.</p></div><div><h3>Liên hệ</h3><p><MapPin size={15}/> {contact.address}</p><a href={`tel:${contact.phone}`}><Phone size={15}/> {contact.phoneDisplay}</a><a href={`mailto:${contact.email}`}>{contact.email}</a></div><div className="credit">Design &amp; development by <a href="https://nadtech.app/">NAD</a></div></footer>; }
