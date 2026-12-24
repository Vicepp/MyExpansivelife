import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import TrustedBy from '../components/TrustedBy'
import Problem from '../components/Problem'
import StepsGrid from '../components/StepsGrid'
import BulletSplit from '../components/BulletSplit'
import AffiliateForm from '../components/AffiliateForm'
import Testimonials from '../components/Testimonials'
import { Newsletter } from '../components/Footer'

const RECEIVE = [
  'Want to grow personally, professionally and financially, not just one of the three',
  "Are exploring what's possible beyond their primary career",
  'Want a stronger personal brand and more visibility in their industry',
  'Are curious about entrepreneurship, investing or a second income',
  'Need real accountability, not just more information',
  'Are tired of trying to figure it all out on their own',
]

export default function Affiliate() {
  return (
    <>
      <Seo
        title="Affiliate Program"
        description="Recommend The Professional Visibility and Growth Course to your audience and earn 20% on every enrolment that comes through your personal link."
        path="/affiliate"
      />
      <PageHero
        lead="Recommend it because you believe in it."
        accent="Get paid because it works."
        body="This time, get paid for it. Share The Professional Visibility and Growth Course with your audience and earn 20% on every enrolment that comes through your personal link."
      />
      <TrustedBy />
      <Problem
        tone="gold"
        videoUrl="https://youtu.be/4WWnu8k3V7Y"
        videoTitle="How to Join the My Expansive Life Affiliate Program"
      />
      <StepsGrid />
      <BulletSplit
        eyebrow="What you receive"
        title="Everything you need to promote with confidence."
        items={RECEIVE}
      />
      <AffiliateForm />
      <Testimonials />
      <Newsletter tone="gold" />
    </>
  )
}
