import { Link, useParams } from "react-router-dom";
import { PageHeading } from "@/Components/Common/Sections";
import { FormNote } from "@/Components/Common/Form";
import { useAdminData } from "@/Components/Admin/AdminStore";
const content: Record<string, { title: string; sections: [string, string][] }> = {
  shipping: {
    title: "Shipping & delivery",
    sections: [
      [
        "A little joy, delivered",
        "The live store will show serviceable pincodes, delivery charges, shipping thresholds and courier estimates before checkout.",
      ],
      [
        "Following the happy trail",
        "After dispatch, the order page will show the courier and tracking reference. Guests can use the tracking page.",
      ],
      [
        "Cash on delivery",
        "COD eligibility, fees and order limits depend on owner settings and pincode serviceability.",
      ],
    ],
  },
  returns: {
    title: "Returns & refunds",
    sections: [
      [
        "A helping hand",
        "Return windows, product exclusions, condition requirements and refund timelines will be confirmed by the owner before launch.",
      ],
      [
        "Requesting a return",
        "Open a delivered order, select the items and tell us the reason. The support team will review the request.",
      ],
      [
        "Refund updates",
        "Refund status will appear against the order once a payment provider is connected.",
      ],
    ],
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      [
        "Your information",
        "This local prototype uses sample records. Cart and wishlist selections stay in browser storage; profile and order preview data stay in the current app session.",
      ],
      [
        "Before the store launches",
        "The final policy must describe customer information, purposes, consent, retention, service providers and customer rights.",
      ],
      [
        "A little control",
        "Use your browser’s site-data settings to remove the demo cart and wishlist.",
      ],
    ],
  },
  terms: {
    title: "Terms & conditions",
    sections: [
      [
        "About this preview",
        "PlayNest is currently a frontend client design. No real account, payment or order is created.",
      ],
      [
        "Product information",
        "Illustrations, prices, ratings, stock and certification fields are demo content. Final product information must be reviewed before sale.",
      ],
      [
        "Before launch",
        "Business identity, purchase terms, responsibilities, disputes and applicable policies must be reviewed by the owner.",
      ],
    ],
  },
};
export default function Legal() {
  const { policy = "shipping" } = useParams();
  const data = content[policy] || content.shipping;
  const { settings } = useAdminData();
  return (
    <div className="container page narrow-page">
      <PageHeading
        eyebrow="THE IMPORTANT LITTLE DETAILS"
        title={data.title}
        description="Clear information for a little peace of mind."
      />
      <FormNote>
        Policy design placeholder. Final business and legal copy requires owner review.
      </FormNote>
      {settings[policy] && <div className="panel policy-owner-copy">{settings[policy]}</div>}
      <div className="policy-copy">
        {data.sections.map(([heading, copy]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{copy}</p>
          </section>
        ))}
      </div>
      <Link to="/contact" className="text-link">
        Need a little help? Contact us.
      </Link>
    </div>
  );
}
