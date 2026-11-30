import type { Metadata } from "next";
import pages from "@/data/pages.json";
import { PageView, lookupPage } from "@/components/sites/anyla/PageView";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return pages.filter((p)=>p.slug && !p.slug.includes('/')).map((p)=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const page=lookupPage((await params).slug);return {title:page.title,description:page.description||page.title};}
export default async function Page({params}:Props){return <PageView page={lookupPage((await params).slug)}/>;}
