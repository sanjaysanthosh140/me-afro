import { notFound } from "next/navigation";
import { DEPARTMENTS, getDepartmentBySlug, getSubcategoryBySlugs } from "@/data/categories";
import { DepartmentListing } from "@/components/catalog/department-listing";
import { SubcategoryListing } from "@/components/catalog/subcategory-listing";

export function generateStaticParams() {
  const params: { segments: string[] }[] = [];
  for (const dept of DEPARTMENTS) {
    params.push({ segments: [dept.slug] });
    for (const sub of dept.subcategories) {
      params.push({ segments: [dept.slug, sub.slug] });
    }
  }
  return params;
}

export default async function CategoryRoutePage({
  params,
}: {
  params: Promise<{ segments: string[] }>;
}) {
  const { segments } = await params;

  if (segments.length === 1) {
    const dept = getDepartmentBySlug(segments[0]);
    if (!dept) notFound();
    return <DepartmentListing department={dept} />;
  }

  if (segments.length === 2) {
    const { department, subcategory } = getSubcategoryBySlugs(segments[0], segments[1]);
    if (!department || !subcategory) notFound();
    return <SubcategoryListing department={department} subcategory={subcategory} />;
  }

  notFound();
}
