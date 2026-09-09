import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Candellar Education collects, uses, and protects personal information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <article className="legal-card">
        <Link className="legal-brand" href="/" aria-label="Candellar Education home">
          <Image src="/brand/logo-primary.png" alt="Candellar Education" width={88} height={88} priority />
          <span>Candellar Education</span>
        </Link>

        <p className="legal-kicker">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Effective 9 September 2026</p>

        <p>
          Candellar Education (&ldquo;Candellar&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy. This policy explains what personal information we collect, how we use it, and the choices available to you when you use our website, contact us, or interact with our services and social media accounts.
        </p>

        <h2>Information we collect</h2>
        <p>Depending on how you interact with us, we may collect:</p>
        <ul>
          <li>Your name, email address, phone number, and preferred contact method.</li>
          <li>Student age, grade level, learning needs, programme interests, and other information you choose to provide.</li>
          <li>Enquiry, consultation, placement-test, enrolment, payment-status, and follow-up information.</li>
          <li>Messages, conversation history, and information submitted through Facebook, Messenger, forms, email, or other communication channels.</li>
          <li>Technical and referral information, such as device and browser data, Meta platform identifiers, and advertising referral or ad identifiers.</li>
        </ul>

        <h2>How we use information</h2>
        <p>We use personal information to:</p>
        <ul>
          <li>Respond to enquiries and recommend suitable education services.</li>
          <li>Arrange consultations, assessments, enrolments, and ongoing support.</li>
          <li>Maintain our customer relationship records and follow up on requests.</li>
          <li>Understand and measure the effectiveness of our website and advertising.</li>
          <li>Protect our services, prevent misuse, and meet applicable legal obligations.</li>
        </ul>

        <h2>Service providers and sharing</h2>
        <p>
          We do not sell personal information. We may share information with service providers that help us operate our services, communications, analytics, hosting, and customer records. These providers may include Meta, Notion, Microsoft Teams, Anthropic, GitHub, Vercel, Render, Sanity, and Resend. They process information under their own terms or on our behalf, as applicable. We may also disclose information when required by law or to protect people, rights, and services.
        </p>

        <h2>Retention and security</h2>
        <p>
          We keep personal information only for as long as reasonably necessary for the purposes described above, including legal, accounting, safeguarding, security, and dispute-resolution needs. We use reasonable administrative and technical measures to protect the information we hold, although no online system can be guaranteed completely secure.
        </p>

        <h2>Children&rsquo;s information</h2>
        <p>
          Our education services may concern children, but enquiries and arrangements should be made by a parent, guardian, or other authorised adult. Please do not ask a child to submit personal information directly without appropriate adult involvement and consent.
        </p>

        <h2>Your choices and requests</h2>
        <p>
          You may ask to access, correct, or delete personal information associated with you, subject to applicable law and any information we must retain. See our <Link href="/data-deletion">Data Deletion Instructions</Link> or contact us using the details below.
        </p>

        <h2>Updates and contact</h2>
        <p>
          We may update this policy as our services change. The effective date above identifies the latest version. For privacy questions or requests, email <a href="mailto:contact@candellarsg.com">contact@candellarsg.com</a>.
        </p>

        <nav className="legal-nav" aria-label="Legal links">
          <Link href="/">Return home</Link>
          <Link href="/data-deletion">Data deletion</Link>
        </nav>
      </article>
    </main>
  )
}
