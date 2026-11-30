import ProductDetailPage from "../../components/ProductDetailPage";

export default function KediDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <ProductDetailPage animal="cat" params={params} />;
}
