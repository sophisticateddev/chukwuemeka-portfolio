import WorkPage, { fullWorkParams, workMetadata } from "@/components/pages/WorkPage";

export const dynamicParams = false;
export const generateStaticParams = () => fullWorkParams("en");
export const generateMetadata = ({ params }: { params: { slug: string } }) => workMetadata("en", params.slug, "full");

export default function Page({ params }: { params: { slug: string } }) {
  return <WorkPage locale="en" slug={params.slug} view="full" />;
}
