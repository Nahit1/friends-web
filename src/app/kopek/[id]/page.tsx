import ProductDetailPage from "../../components/ProductDetailPage";

export default function KopekDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ProductDetailPage animal="dog" params={params} />;
}
