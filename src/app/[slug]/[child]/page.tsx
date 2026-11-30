import type { Metadata } from "next";
import pages from "@/data/pages.json";
import { PageView, lookupPage } from "@/components/sites/anyla/PageView";
type Props={params:Promise<{slug:string;child:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return pages.filter((p)=>p.slug.includes('/')).map((p)=>{const [slug,child]=p.slug.split('/');return {slug,child};});}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug,child}=await params;const page=lookupPage(`${slug}/${child}`);return {title:page.title,description:page.description||page.title};}
export default async function Page({params}:Props){const {slug,child}=await params;return <PageView page={lookupPage(`${slug}/${child}`)}/>;}
