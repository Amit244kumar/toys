import { Link } from "react-router-dom";
import { Sparkles, Star, Heart } from "lucide-react";
import { ToyIllustration } from "@/Components/Common/ToyIllustration";
import {
  CategorySection,
  Favourites,
  MemberBanner,
  ShopByAge,
  TrustStrip,
} from "@/Components/Common/Sections";
export function Hero() {
  return (
    <section className="container hero-section">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} /> A LITTLE WORLD OF WONDER
          </p>
          <h1>
            Big smiles.
            <br />
            Little{" "}
            <span>
              discoveries.
              <svg viewBox="0 0 370 20" aria-hidden="true">
                <path
                  d="M5 13Q170 -4 365 11"
                  stroke="currentColor"
                  strokeWidth="9"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p>
            For curious minds, tiny hands, and imaginations
            <br className="desktop-break" /> that are anything but little. Let’s find their next
            favourite.
          </p>
          <div className="hero-buttons">
            <Link className="button button-primary button-lg" to="/shop">
              Let’s play
            </Link>
            <Link className="button button-secondary button-lg" to="/gifting">
              ✦ Gift a little joy
            </Link>
          </div>
          <div className="hero-love">
            <div className="mini-avatars">
              <span>☺</span>
              <span>☻</span>
              <span>☺</span>
            </div>
            <div>
              <span className="stars">★★★★★</span>
              <small>Made for happy little moments</small>
            </div>
          </div>
        </div>
        <div
          className="hero-scene"
          aria-label="A teddy bear, blocks and toy car on a playful stage"
        >
          <span className="hero-orbit orbit-one" />
          <span className="hero-orbit orbit-two" />
          <div className="hero-cloud cloud-one" />
          <div className="hero-cloud cloud-two" />
          <Star className="scene-star star-one" fill="currentColor" />
          <Sparkles className="scene-star star-two" />
          <span className="scene-small-star">✦</span>
          <div className="toy-stage" />
          <ToyIllustration kind="bear" className="hero-bear" />
          <ToyIllustration kind="blocks" className="hero-blocks" />
          <ToyIllustration kind="car" className="hero-car" />
          <div className="floating-note">
            <Heart size={17} fill="currentColor" />
            Little things.
            <br />
            <strong>Big happy feelings.</strong>
          </div>
          <span className="scene-caption">a little more imagination, please.</span>
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategorySection />
      <Favourites />
      <ShopByAge />
      <MemberBanner />
      <section className="container section story-strip">
        <ToyIllustration kind="rocket" />
        <div>
          <p className="eyebrow">PLAY IS A BIG LITTLE THING</p>
          <h2>
            More than a toy.
            <br />A world waiting to happen.
          </h2>
          <p>
            We believe in the magic of everyday play. The tower that tumbles,
            <br className="desktop-break" />
            the bear that goes everywhere, and the stories only they can tell.
          </p>
          <Link to="/about" className="text-link">
            Meet the people behind the play
          </Link>
        </div>
      </section>
    </>
  );
}
