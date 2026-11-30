import ProductListPage from "../components/ProductListPage";

export default function KediPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <ProductListPage
      animal="cat"
      basePath="/kedi"
      hero={{ src: "/images/kedi4.png", alt: "Kedi" }}
      searchParams={searchParams}
    />
  );
}
