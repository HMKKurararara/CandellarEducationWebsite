import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Data Deletion Instructions',
  description: 'How to request deletion of personal information held by Candellar Education.',
  alternates: { canonical: '/data-deletion' },
}

export default function DataDeletionPage() {
  return (
    <main className="legal-page">
      <article className="legal-card">
        <Link className="legal-brand" href="/" aria-label="Candellar Education home">
          <Image src="/brand/logo-primary.png" alt="Candellar Education" width={88} height={88} priority />
          <span>Candellar Education</span>
        </Link>

        <p className="legal-kicker">Privacy request</p>
        <h1>Data Deletion Instructions</h1>
        <p className="legal-updated">Effective 9 September 2026</p>

        <p>You can ask Candellar Education to delete personal information associated with you or your interactions with our services.</p>

        <h2>How to submit a request</h2>
        <ol>
          <li>Email <a href="mailto:contact@candellarsg.com?subject=Data%20deletion%20request">contact@candellarsg.com</a> with the subject line <strong>Data deletion request</strong>.</li>
          <li>Provide your name and the email address, phone number, or Messenger profile name you used to contact us.</li>
          <li>Tell us which service or interaction the request concerns, such as a website enquiry, Messenger conversation, consultation, or enrolment.</li>
        </ol>

        <div className="legal-note">
          Do not send passwords, access tokens, government identification, or payment-card information. We will contact you if limited additional information is needed to verify the request.
        </div>

        <h2>What happens next</h2>
        <p>
          After verifying the request, we will delete or de-identify the relevant information from systems we control and confirm completion. We may retain limited records where reasonably required for legal, accounting, safeguarding, fraud-prevention, security, or dispute-resolution purposes.
        </p>

        <h2>Questions</h2>
        <p>
          For more information, read our <Link href="/privacy">Privacy Policy</Link> or email <a href="mailto:contact@candellarsg.com">contact@candellarsg.com</a>.
        </p>

        <nav className="legal-nav" aria-label="Legal links">
          <Link href="/">Return home</Link>
          <Link href="/privacy">Privacy policy</Link>
        </nav>
      </article>
    </main>
  )
}
