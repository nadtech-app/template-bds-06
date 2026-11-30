import pages from "@/data/pages.json";
import { PageView } from "@/components/sites/anyla/PageView";
export default function Home(){const page=pages.find((p)=>!p.slug)!;return <PageView page={page}/>;}
