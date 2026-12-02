import ProductListPage from "../components/ProductListPage";

export default function KopekPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <ProductListPage
      animal="dog"
      basePath="/kopek"
      hero={{ src: "/images/kopek.png", alt: "Köpek" }}
      searchParams={searchParams}
    />
  );
}
