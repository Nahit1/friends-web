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
      searchParams={searchParams}
    />
  );
}
