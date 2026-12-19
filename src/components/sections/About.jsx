import { education, profile } from '../../data/profile'
import FadeIn from '../motion/FadeIn'
import Portrait from '../Portrait'
import SectionHeading from '../ui/SectionHeading'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x">
        <SectionHeading id="about-title" index="01" kicker="About" title="Software development with Python and AI/ML." />

        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Portrait />
          </div>

          <FadeIn delay={0.1} className="space-y-6 text-lg leading-relaxed md:text-xl">
            <p className="text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              I’m Lokesh, a final-year B.Tech AI/ML student at {education.school} in {profile.location.split(',')[0]}, graduating in May 2027 with a CGPA of {education.cgpa}.
            </p>
            <p className="text-muted">
              My focus is software development with Python and AI/ML: APIs, backend workflows, case workflows, databases,
              testing, and the checks that make model outputs traceable and reviewable.
            </p>
            <p className="text-muted">
              My main project applies that approach to medical-imaging workflows, currently centred on CT models. I’m
              looking for a full-time internship from January to June 2027, open to relocation anywhere in India and
              remote work globally, while I keep strengthening DSA, SQL, testing, and backend engineering.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
