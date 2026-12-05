import { Link } from "react-router-dom";
import { PageHeading } from "@/Components/Common/Sections";
import { faqs } from "@/helpers/demo-data";
export default function Faqs() {
  return (
    <div className="container page narrow-page">
      <PageHeading
        eyebrow="LITTLE QUESTIONS, HELPFUL ANSWERS"
        title="A helping hand for happy play."
        description="From the first click to the next playtime. Here are a few things you might wonder."
      />
      <div className="faq-list">
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>
              {f.q}
              <span>+</span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <div className="help-banner">
        <h2>Still a little curious?</h2>
        <p>We’d love to help find the answer.</p>
        <Link className="button button-primary" to="/contact">
          Say hello to PlayNest
        </Link>
      </div>
    </div>
  );
}
