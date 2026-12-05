import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ImagePlus } from "lucide-react";
import { toast } from "sonner";
import { AdminHeading } from "@/Components/Admin/AdminUI";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { useStore } from "@/Components/Common/Store";
import { Field, SelectField, FormNote } from "@/Components/Common/Form";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { Button } from "@/Components/UI/button";
import type { Product, ToyKind } from "@/helpers/types";
export default function ProductForm() {
  const { id } = useParams();
  const { products, setProducts } = useStore(),
    { categories } = useAdminData();
  const navigate = useNavigate();
  const existing = products.find((p) => p.id === id);
  const [media, setMedia] = useState<string[]>([]);
  useEffect(() => () => media.forEach((url) => URL.revokeObjectURL(url)), [media]);
  if (id && !existing)
    return (
      <div className="panel">
        <h1>Product not found</h1>
        <Link to="/admin/products">Back to catalog</Link>
      </div>
    );
  function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget),
      name = String(d.get("name")),
      category = String(d.get("category"));
    const price = Number(d.get("price")),
      originalPrice = Number(d.get("originalPrice"));
    if (originalPrice < price) {
      toast.error("Original price must be at least the selling price.");
      return;
    }
    const status =
      (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "draft"
        ? "Draft"
        : "Active";
    const product: Product = {
      id:
        existing?.id ||
        `${name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")}-${Date.now().toString(36)}`,
      name,
      category,
      kind: categories.find((c) => c.id === category)?.kind || "blocks",
      price,
      originalPrice,
      age: String(d.get("age")),
      brand: String(d.get("brand")),
      rating: existing?.rating || 4.8,
      reviews: existing?.reviews || 0,
      stock: Number(d.get("stock")),
      color: existing?.color || "#EEE7FF",
      tag: String(d.get("tag") || "A new little wonder"),
      gst: Number(d.get("gst")) as 12 | 18,
      description: String(d.get("description")),
      featured: d.get("featured") === "on",
      status,
    };
    setProducts((old) =>
      existing ? old.map((p) => (p.id === existing.id ? product : p)) : [...old, product],
    );
    toast.success(
      status === "Draft"
        ? "Product draft saved in preview."
        : "Product added to the local catalog.",
    );
    navigate("/admin/products");
  }
  return (
    <>
      <AdminHeading
        title={existing ? "Edit product" : "A new little wonder"}
        description="Product details, pricing, safety and a little personality."
      >
        <Link to="/admin/products" className="button button-secondary button-sm">
          Back to products
        </Link>
      </AdminHeading>
      <form onSubmit={save} className="product-form-grid">
        <div>
          <section className="panel">
            <h2>Product information</h2>
            <Field label="Product name" name="name" defaultValue={existing?.name} required />
            <div className="form-grid">
              <SelectField
                label="Category"
                name="category"
                defaultValue={existing?.category || "blocks"}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </SelectField>
              <SelectField label="Age group" name="age" defaultValue={existing?.age || "3–5"}>
                {["0–2", "3–5", "6–8", "9+"].map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </SelectField>
            </div>
            <Field
              label="Brand"
              name="brand"
              defaultValue={existing?.brand || "Little Wonders"}
              required
            />
            <div className="field">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                defaultValue={existing?.description}
                required
                minLength={15}
              />
            </div>
            <Field
              label="Product badge"
              name="tag"
              defaultValue={existing?.tag || "A new little wonder"}
            />
          </section>
          <section className="panel">
            <h2>Pricing & inventory</h2>
            <div className="form-grid">
              <Field
                label="Selling price (₹)"
                name="price"
                type="number"
                min="1"
                step=".01"
                required
                defaultValue={existing?.price || 899}
              />
              <Field
                label="Original price (₹)"
                name="originalPrice"
                type="number"
                min="1"
                step=".01"
                required
                defaultValue={existing?.originalPrice || 1099}
              />
              <Field
                label="Stock quantity"
                name="stock"
                type="number"
                min="0"
                step="1"
                required
                defaultValue={existing?.stock ?? 0}
              />
              <SelectField label="GST rate" name="gst" defaultValue={existing?.gst || 12}>
                <option value="12">12%</option>
                <option value="18">18%</option>
              </SelectField>
            </div>
            <Field label="SKU reference" name="sku" placeholder="PN-BLK-001" />
            <FormNote>
              10% member savings apply automatically to active demo products. Prices are tax
              inclusive.
            </FormNote>
          </section>
          <section className="panel">
            <h2>Safety & product details</h2>
            <div className="form-grid">
              <Field label="BIS certificate reference" name="bis" placeholder="To be verified" />
              <Field label="Material" name="material" placeholder="e.g. Wood" />
              <Field label="Dimensions" name="dimensions" placeholder="L × W × H in cm" />
              <Field label="Weight" name="weight" placeholder="Weight in grams" />
            </div>
            <FormNote>
              Certification, SKU, material, size, weight and media are form-design fields in this
              preview. Verify and connect them before launch.
            </FormNote>
          </section>
        </div>
        <div>
          <section className="panel">
            <h2>Product media</h2>
            <label className="media-upload">
              <ImagePlus size={35} />
              <strong>Add a little picture magic</strong>
              <span>Choose images from your device</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = [...(e.target.files || [])];
                  setMedia(files.map((file) => URL.createObjectURL(file)));
                }}
              />
            </label>
            {media.length ? (
              <div className="media-previews">
                {media.map((url) => (
                  <img key={url} src={url} alt="Selected product upload preview" />
                ))}
              </div>
            ) : (
              <ToyIllustration kind={existing?.kind || "blocks"} className="form-toy-preview" />
            )}
            <small className="muted">Local previews only. No files are uploaded.</small>
          </section>
          <section className="panel">
            <h2>Visibility</h2>
            <label className="check-label">
              <input name="featured" type="checkbox" defaultChecked={existing?.featured} />
              Feature this little wonder
            </label>
            <p className="muted">Draft products stay out of the storefront catalog.</p>
            <Button type="submit" name="action" value="publish" className="full-width">
              {existing ? "Save product changes" : "Add to catalog"}
            </Button>
            <Button
              type="submit"
              name="action"
              value="draft"
              className="full-width"
              variant="secondary"
            >
              Save as draft
            </Button>
          </section>
        </div>
      </form>
    </>
  );
}
