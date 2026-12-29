import { Dumbbell, LockKeyhole, ClipboardList } from 'lucide-react';
import { StudioHero } from './StudioHero';
import studioImage from '../assets/images/hero_sanctuary_studio_1795082023797.jpg';

const studioFeatures = [
  { icon: LockKeyhole, title: 'Private, women-only space', description: 'A private entry and an all-female team.' },
  { icon: Dumbbell, title: 'Cardio and strength equipment', description: 'Treadmills, cross-trainers, steppers and resistance machines.' },
  { icon: ClipboardList, title: 'Individual guidance', description: 'Female coaches help with exercise technique and Bangladeshi meal plans.' },
];

export function HeroAndAbout() {
  return (
    <>
      <StudioHero />
      <section id="about" className="studio-about scroll-mt-20" aria-labelledby="studio-about-title">
        <div className="studio-about__inner">
          <figure className="studio-about__image">
            <img src={studioImage} alt="Fitness studio training space" loading="lazy" />
            <figcaption>Studio facilities</figcaption>
          </figure>
          <div>
            <p className="studio-section-label">About the studio</p>
            <h2 id="studio-about-title">A private space to train</h2>
            <p className="studio-about__intro">
              Slim Fit Gym in Mirpur-2 offers women a place to build strength, join group classes and train with individual guidance.
            </p>
            <ul className="studio-about__features">
              {studioFeatures.map(({ icon: Icon, title, description }) => (
                <li key={title}>
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
