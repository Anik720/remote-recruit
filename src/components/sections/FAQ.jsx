import AnimatedSection from '../ui/AnimatedSection'

const faqs = [
  {
    question: 'Do I have to sign a long-term contract?',
    answer:
      'No long-term commitment required. RemoteRecruit operates on a month-to-month basis with no cancellation fees. You can upgrade, downgrade, or cancel your plan at any time — no questions asked.',
  },
  {
    question: 'Can I pay for a whole year?',
    answer:
      'Yes! Annual billing is available and saves you 20% compared to monthly billing. You can switch to annual at any time from your account settings, and the difference will be prorated.',
  },
  {
    question: 'What if I need help?',
    answer:
      'Our support team is available via live chat and email. Free plan users get community support, Growth plan users get priority email support with a 4-hour response time, and Enterprise customers get a dedicated Customer Success Manager.',
  },
  {
    question: 'How does the AI matching work?',
    answer:
      'Our AI evaluates candidates across 50+ signals including skills, experience, timezone, salary expectations, and culture fit indicators. It continuously learns from your team\'s feedback to improve recommendations over time.',
  },
  {
    question: 'Can I post jobs internationally?',
    answer:
      'Absolutely. RemoteRecruit has candidates in 150+ countries. You can filter by timezone, country, or region. We also surface local compliance notes so you can hire confidently across borders.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-xl max-w-3xl">
        <AnimatedSection className="mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-gray-900 tracking-tight leading-tight">
            Common Questions
          </h2>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            Get answers to questions about RemoteRecruit's features, pricing, and support.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="space-y-10">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-100 pb-10 last:border-b-0 last:pb-0">
                <h3 className="text-[17px] font-semibold text-gray-900 leading-snug mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
