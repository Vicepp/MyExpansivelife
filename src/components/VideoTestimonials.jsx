import { Container } from './primitives'
import Reveal from './Reveal'
import VideoEmbed from './VideoEmbed'

/**
 * Member video testimonials (YouTube Shorts). They load as a poster with a
 * play button and only start when tapped, so nothing autoplays here.
 */
export const VIDEO_TESTIMONIALS = [
  {
    url: 'https://www.youtube.com/shorts/C72zppeTyeI',
    name: 'Jovi Stevenson',
    role: 'Founder, BestView LLC',
  },
  {
    url: 'https://www.youtube.com/shorts/HWPq117F1HE',
    name: 'Lajide Lawoyin',
    role: 'Community Member',
  },
  {
    url: 'https://www.youtube.com/shorts/dLl5IM3XeT4',
    name: 'Uzoamaka Eke, MD',
    role: 'Financial Professional',
  },
]

/** The three videos side by side (stacked on phones), each with a name card. */
export function VideoTestimonialGrid({ className = '' }) {
  return (
    <div className={`mx-auto grid max-w-[1040px] gap-8 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {VIDEO_TESTIMONIALS.map((t, i) => (
        <Reveal key={t.url} delay={i * 90} as="figure" className="mx-auto w-full max-w-[320px]">
          <VideoEmbed
            url={t.url}
            title={`${t.name} testimonial`}
            vertical
            label="Tap to play"
            className="rounded-3xl! bg-forest! shadow-[0_24px_60px_-28px_rgb(24_55_52/0.55)] ring-1 ring-gold/20"
          />
          <figcaption className="mt-5 text-center">
            <strong className="block text-[16px] font-semibold text-forest">{t.name}</strong>
            <span className="text-[13.5px] text-ink/65">{t.role}</span>
          </figcaption>
        </Reveal>
      ))}
    </div>
  )
}

/** Standalone section, used on the course page. */
export default function VideoTestimonials() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <Reveal>
          <p className="text-center text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
            What students say
          </p>
          <h2 className="mt-3 text-center font-display text-[30px] text-forest lg:text-[36px]">
            Real professionals. Real results.
          </h2>
        </Reveal>
        <VideoTestimonialGrid className="mt-12" />
      </Container>
    </section>
  )
}
