import WorkPage, { fullWorkParams, workMetadata } from "@/components/pages/WorkPage";

export const dynamicParams = false;
export const generateStaticParams = () => fullWorkParams("fr");
export const generateMetadata = ({ params }: { params: { slug: string } }) => workMetadata("fr", params.slug, "full");

export default function Page({ params }: { params: { slug: string } }) {
  return <WorkPage locale="fr" slug={params.slug} view="full" />;
}
