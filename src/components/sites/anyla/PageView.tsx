import Link from "next/link";
import { notFound } from "next/navigation";
import pages from "@/data/pages.json";
import site from "@/data/site.json";

type PageData = { slug: string; title: string; description: string; sections: { heading: string; text: string; images: string[]; links: string[][]; body?: string }[] };
const allPages = pages as PageData[];
export function PageView({ page }: { page: PageData }) {
  const images = page.sections.flatMap((section) => section.images);
  const isHome = !page.slug;
  return <main>
    <section className={`page-hero ${isHome ? "home-hero" : ""}`} style={images[0] ? { backgroundImage: `linear-gradient(90deg,rgba(9,30,40,.48),rgba(9,30,40,.08)),url("${images[0]}")` } : undefined}>
      <div><p className="eyebrow">ANYLA SẦM SƠN HOTELS</p><h1>{isHome ? "Khách sạn 5 sao tại Sầm Sơn – Thanh Hóa" : page.title.replace(/\s*-\s*Sầm Sơn$/i, "")}</h1>{isHome && <p className="hero-copy">Tận hưởng kỳ nghỉ trọn vẹn bên bờ biển xanh thơ mộng.</p>}</div>
    </section>
    <div className="content-wrap">
      {!isHome && <p className="breadcrumbs"><Link href="/">Trang chủ</Link><span> / </span>{page.title}</p>}
      {page.sections.map((section, index) => {
        const sectionImages = section.images.filter((src) => src !== images[0] || index > 0);
        return <section className={`content-section ${index % 2 ? "section-muted" : ""}`} key={`${page.slug}-${index}`}>
          {section.heading && <h2>{section.heading}</h2>}
          {section.body ? <div className="article-body" dangerouslySetInnerHTML={{ __html: section.body }} /> : <>{section.text && <p>{section.text}</p>}{section.links.length > 0 && <div className="link-list">{section.links.map(([label,href])=><Link href={href} key={`${href}-${label}`}>{label} →</Link>)}</div>}</>}
          {sectionImages.length > 0 && <div className="image-grid">{sectionImages.slice(0,8).map((src,i)=><img src={src} key={`${src}-${i}`} alt={section.heading || page.title} loading="lazy"/>)}</div>}
        </section>;
      })}
      {page.slug === "lien-he" && <section className="contact-panel"><div><p className="eyebrow">ANYLA SẦM SƠN HOTELS</p><h2>Liên hệ với chúng tôi</h2><p>{site.contact.address}</p><p><a href={`tel:${site.contact.phone}`}>{site.contact.phoneDisplay}</a></p><p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p></div><form action={`mailto:${site.contact.email}`} method="post" encType="text/plain"><h2>Gửi yêu cầu</h2><label>Họ và tên<input name="name" autoComplete="name" required /></label><label>Email<input type="email" name="email" autoComplete="email" required /></label><label>Số điện thoại<input type="tel" name="phone" autoComplete="tel" /></label><label>Nội dung<textarea name="message" rows={4} required /></label><button type="submit">GỬI THÔNG TIN</button></form></section>}
      {isHome && <section className="quick-links"><h2>Khám phá Anyla</h2><div>{allPages.filter((p)=>p.slug && ['phong-luu-tru','hoi-nghi-tiec-cuoi','tien-ich','uu-dai','tin-tuc'].includes(p.slug)).map((p)=><Link href={`/${p.slug}/`} key={p.slug}>{p.title.replace(/\s*-\s*Sầm Sơn$/i, "")} →</Link>)}</div></section>}
    </div>
  </main>;
}
export function lookupPage(slug: string) { const page=allPages.find((item)=>item.slug===slug); if(!page) notFound(); return page; }
