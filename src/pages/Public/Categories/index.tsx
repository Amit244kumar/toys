import { Link } from "react-router-dom";
import { PageHeading } from "@/Components/Common/Sections";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { useAdminData } from "@/Components/Admin/AdminStore";
export default function Categories() {
  const { categories } = useAdminData();
  return (
    <div className="container page">
      <PageHeading
        eyebrow="A WHOLE TOY BOX OF POSSIBILITIES"
        title="So many ways to play."
        description="Follow their curiosity. There’s a little world waiting in every corner."
      />
      <div className="category-page-grid">
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/shop?category=${c.id}`}
            className="category-tile"
            style={{ background: c.color }}
          >
            <ToyIllustration kind={c.kind} />
            <h2>{c.name}</h2>
            <p>{c.description}</p>
            <span>Let’s explore</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
