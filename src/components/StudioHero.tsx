import { ArrowRight, Clock3, MapPin } from 'lucide-react';

export function StudioHero() {
  return (
    <section id="hero" className="studio-hero scroll-mt-20" aria-labelledby="studio-hero-title">
      <div className="studio-hero__inner">
        <div className="studio-hero__copy">
          <p className="studio-hero__location"><MapPin size={16} aria-hidden="true" /> Mirpur-2, Dhaka</p>
          <h1 id="studio-hero-title">A fitness studio<br />for women</h1>
          <p className="studio-hero__description">
            Strength training, group classes and individual guidance in a private, women-only space.
          </p>
          <div className="studio-hero__actions">
            <a href="#pricing" className="studio-hero__primary">Explore memberships <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="#schedule" className="studio-hero__secondary">View class times</a>
          </div>
          <p className="studio-hero__hours"><Clock3 size={16} aria-hidden="true" /> Saturdayâ€“Thursday, 7:30 AMâ€“10:00 PM</p>
        </div>
        <figure className="studio-hero__portrait">
          <img src="/assets/hero_female_athlete_cutout.png" alt="Woman in modest athletic wear" />
          <figcaption><span>Slim Fit Gym</span><span>Womenâ€™s fitness studio</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
