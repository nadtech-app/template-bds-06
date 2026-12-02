import Script from "next/script";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import routes from "@/data/routes.json";

type PageData = { slug: string; title: string; description: string; bodyClass: string; inlineCss: string; html: string };
type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => routes.map((r) => ({ slug: r ? r.split("/") : [] }));

async function load(slug?: string[]): Promise<PageData> {
  const key = (slug ?? []).map(decodeURIComponent).join("/");
  if (!routes.includes(key)) notFound();
  const file = path.join(process.cwd(), "src/data/pages", `${key.replaceAll("/", "__") || "index"}.json`);
  return JSON.parse(await readFile(file, "utf8"));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load((await params).slug);
  return { title: p.title, description: p.description };
}

export default async function Page({ params }: Props) {
  const p = await load((await params).slug);
  return (
    <body className={p.bodyClass}>
        <script src="/demo-form.js" async />
      <style dangerouslySetInnerHTML={{ __html: p.inlineCss }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: p.html }} />
      <Script src="/gsap-fx.js" strategy="afterInteractive" />
    </body>
  );
}
