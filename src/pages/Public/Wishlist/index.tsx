import { isVisibleProduct } from "@/helpers/commerce";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { ProductCard } from "@/Components/Common/ProductCard";
import { useStore } from "@/Components/Common/Store";
export default function Wishlist() {
  const { products, wishlist } = useStore();
  const saved = products.filter((p) => isVisibleProduct(p) && wishlist.includes(p.id));
  return (
    <div className="container page">
      <PageHeading
        eyebrow="SAVED FOR A HAPPY DAY"
        title="Their someday favourites."
        description="A little wish list. A whole lot of possibilities."
      />
      {saved.length ? (
        <div className="product-grid">
          {saved.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="A little room for wishes."
          description="Tap the heart on a toy to save a favourite for another happy day."
        />
      )}
    </div>
  );
}
