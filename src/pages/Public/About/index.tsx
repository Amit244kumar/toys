import { Link } from "react-router-dom";
import { Heart, Lightbulb, Sprout } from "lucide-react";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import { PageHeading, MemberBanner } from "@/Components/Common/Sections";
export default function About() {
  return (
    <>
      <div className="container page">
        <section className="about-hero">
          <div>
            <PageHeading
              eyebrow="OUR LITTLE STORY"
              title="Small toys. Wonderfully big possibilities."
              description="We’re building a happy little home for the toys that become part of growing up."
            />
            <p>
              The first tower. The favourite bear. The afternoon that becomes a story. We believe
              play is where little people make their biggest discoveries.
            </p>
            <Link className="button button-primary" to="/shop">
              Find a little wonder
            </Link>
          </div>
          <div className="about-art">
            <ToyIllustration kind="bear" />
            <ToyIllustration kind="blocks" />
          </div>
        </section>
        <section className="section">
          <h2>A few little things we believe.</h2>
          <div className="values-grid">
            {[
              {
                icon: Heart,
                title: "Picked with a little love",
                copy: "Thoughtful choices, clear information and toys that invite another day of play.",
              },
              {
                icon: Lightbulb,
                title: "Let imagination lead",
                copy: "Open-ended adventures that leave plenty of room for their own little ideas.",
              },
              {
                icon: Sprout,
                title: "Every stage is a wonder",
                copy: "From first discoveries to bigger challenges, growing up deserves good play.",
              },
            ].map(({ icon: Icon, title, copy }) => (
              <article className="panel" key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <MemberBanner />
    </>
  );
}
