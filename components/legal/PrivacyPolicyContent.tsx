import React from 'react';

export const PrivacyPolicyContent: React.FC = () => {
  return (
    <>
      <section id="scope" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">1. Scope and Contact</h2>
        <p className="text-subtle">
          Perflection.AI, Inc. ("we," "us," or "our") provides the SneakySwing mobile app (the
          "App"). This policy explains how we collect, use, disclose, and protect information when
          you create an account, record or upload golf swing videos, receive motion or AI analysis,
          share reports with a coach, pay a coach for a review or receive payouts as a coach, purchase
          digital entitlements in the App, or contact support. It also covers our website,
          perflection.ai (the &quot;Site&quot;), including the analytics described in Section 5.
        </p>
        <p className="text-subtle">
          Questions or privacy requests can be sent to{' '}
          <a
            href="mailto:operation@perflection.ai"
            className="font-bold text-green hover:text-ink"
          >
            operation@perflection.ai
          </a>
          .
        </p>
      </section>

      <section id="collect" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">2. Information We Collect</h2>
        <p className="text-subtle">
          The information we collect depends on how you use the App. We only ask for information
          that helps us run the App and the swing-analysis services inside it.
        </p>

        <h3 className="text-xl font-display font-bold text-ink">Account and identity data</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>Email address, password, and display name if you sign up with email.</li>
          <li>
            Limited account details from Apple Sign In or Google Sign-In, such as your name, email
            address, and authentication token.
          </li>
          <li>Optional profile information you choose to add, such as an avatar or coach bio.</li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Swing and coaching data</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>Golf swing videos, thumbnails, key frames, and related uploads.</li>
          <li>
            Pose, motion, timing, and report data generated from those videos, including AI
            analysis results and coaching annotations.
          </li>
          <li>
            Content you intentionally share with a coach, such as reports, feedback history, and
            related media.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">
          Purchase and entitlement data
        </h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            Subscription status, credit balance, product identifiers, transaction identifiers, and
            restore status for digital purchases made through Apple In-App Purchase.
          </li>
          <li>
            If you pay a coach for a review, Stripe collects your payment details directly. We receive
            limited information from Stripe, such as the amount, currency, payment status, and order
            identifiers.
          </li>
          <li>
            If you are a coach and set up payouts, Stripe collects your identity and bank details on
            its own pages. The App does not collect them. We receive your payout account status and
            store the review price you set.
          </li>
          <li>
            We do not collect, receive, or store your full payment card number or security code.
            Apple processes billing for in-app purchases, and Stripe processes payments to coaches.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">
          Device, diagnostics, and support data
        </h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            Device model, operating system version, app version, device identifiers, IP address,
            language, and network metadata sent to our backend to operate and secure the App.
          </li>
          <li>Push notification token so we can deliver service notifications.</li>
          <li>
            Product analytics, crash reports, and support communications that help us debug and
            improve the App.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Website visits</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            Pages you view, how long you stay, links and buttons you tap, how far you scroll, the site
            or campaign that sent you (for example a search engine, a social app, or a{' '}
            <code>utm_source</code> tag in the link), and whether you tap a download button.
          </li>
          <li>
            Browser and device type, screen size, language, approximate location (country, region,
            and city, derived from your IP address), and identifiers stored in cookies or local
            storage that let the analytics tools recognise a returning browser.
          </li>
          <li>
            With your OK, Microsoft Clarity records how you move through pages (mouse movement,
            taps, and scrolling) as session recordings and heatmaps.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Sensitive content</h3>
        <p className="text-subtle">
          Swing videos may contain your face, body movement, voice, and performance patterns.
          Motion and pose data derived from those videos may also be sensitive in some
          jurisdictions. We use this data to provide the App&apos;s analysis and coaching features, not
          for advertising.
        </p>
      </section>

      <section id="use" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">3. How We Use Information</h2>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>To create and authenticate your account.</li>
          <li>To store, sync, and display your videos, reports, and coach-sharing activity.</li>
          <li>To generate motion metrics and AI-powered swing analysis.</li>
          <li>To process and restore Apple In-App Purchases and keep your entitlement status in sync.</li>
          <li>To process payments to coaches, handle refunds, and keep payment records.</li>
          <li>To send service-related push notifications and respond to support requests.</li>
          <li>To detect fraud, protect the App, and troubleshoot crashes or performance issues.</li>
          <li>To understand product usage and improve App quality and user experience.</li>
          <li>
            To understand how people find and use the Site, which sources and campaigns bring visitors
            who download the App, and how our ads perform.
          </li>
          <li>To comply with legal obligations and enforce our terms.</li>
        </ul>
      </section>

      <section id="share" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">4. When We Share Information</h2>
        <p className="text-subtle">
          We share information only when needed to run the App, when you direct us to share it, or
          when the law requires it.
        </p>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            <strong>Apple:</strong> for Sign in with Apple, App Store purchase processing, and
            Apple push notification services.
          </li>
          <li>
            <strong>Google:</strong> for Google Sign-In and, where used in our analysis pipeline,
            Google Gemini or related Google Cloud AI services.
          </li>
          <li>
            <strong>Firebase:</strong> for mobile infrastructure such as push messaging and app
            support services.
          </li>
          <li>
            <strong>AWS and our backend providers:</strong> for secure storage, compute, report
            generation, and delivery of App features.
          </li>
          <li>
            <strong>Stripe:</strong> for payments to coaches, coach identity verification, and coach
            payouts. Stripe handles this information under its own privacy policy.
          </li>
          <li>
            <strong>PostHog:</strong> for product analytics about App and Site usage. We use PostHog
            to understand feature usage, quality, and where visitors come from, not for targeted
            advertising.
          </li>
          <li>
            <strong>Google Analytics:</strong> for Site analytics, including Google signals, which
            lets Google add aggregated reports such as cross-device use and demographics for visitors
            signed in to a Google account who allow ad personalisation in their Google settings. We
            also use it to measure how our ads perform. We do not use Site data for remarketing or
            personalised ads.
          </li>
          <li>
            <strong>Microsoft Clarity:</strong> for Site session recordings and heatmaps, only after
            you tap OK or Accept in the Site&apos;s analytics banner. It never runs on our invite, share,
            or login link pages.
          </li>
          <li>
            <strong>Coaches you choose to work with:</strong> when you explicitly share reports or
            related content inside the App, and payment details such as the amount and date when you
            pay them for a review.
          </li>
          <li>
            <strong>Legal and safety reasons:</strong> if required by law, court order, or to
            protect users, the App, or our company.
          </li>
        </ul>
        <p className="text-subtle">
          Our service providers listed above must protect personal information with the same or
          equal protection described in this policy.
        </p>
        <p className="text-subtle">
          We do not sell personal information to data brokers. We do not share App data with data
          brokers. We do not link data collected from the App with third-party data for
          cross-app, cross-site, or advertising purposes. Site analytics are described in Section 5.
        </p>
      </section>

      <section id="cookies" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">
          5. Cookies and Tracking Technologies
        </h2>
        <p className="text-subtle">
          <strong>On the Site.</strong> We use Google Analytics and PostHog to measure visits, and
          Microsoft Clarity for session recordings. What runs depends on where your browser says you
          are:
        </p>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            <strong>Europe (the EU and EEA, the United Kingdom, and Switzerland):</strong> nothing
            optional runs until you tap Accept. If you decline, Google Analytics sets no cookies and
            receives only cookieless counts, and PostHog and Clarity do not load.
          </li>
          <li>
            <strong>Everywhere else:</strong> Google Analytics and PostHog run from your first visit,
            and the banner tells you so. Tap Opt out to turn them off; Clarity runs only if you tap OK.
          </li>
          <li>
            If your browser sends a Global Privacy Control signal, we treat it as an opt-out and
            nothing optional runs unless you tap Accept.
          </li>
        </ul>
        <p className="text-subtle">
          You can change your choice at any time under Cookie settings in the Site footer. We keep
          your choice in your browser for 12 months. Google Analytics keeps event-level data for 14
          months.
        </p>
        <p className="text-subtle">
          The Privacy Policy and Terms pages are static legal pages: we do not use cookies, pixels,
          Google Tag, or similar technologies on them, whether they are opened from the App or the
          Site.
        </p>
        <p className="text-subtle">
          The App itself may use SDK-based diagnostics and product analytics to understand crashes,
          feature usage, and service quality. Those tools are used to operate and improve the App,
          not to serve targeted advertising and not to combine your App activity with third-party
          advertising profiles.
        </p>
      </section>

      <section id="ai" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">6. AI Processing</h2>
        <p className="text-subtle">
          SneakySwing includes AI-assisted analysis features. To provide those features, we may send
          the video, report context, motion data, and prompts required for the analysis workflow to
          our backend and to our AI service providers. We use this processing to generate swing
          feedback, summaries, and related App features, not for advertising.
        </p>
      </section>

      <section id="retention" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">
          7. Retention and Account Deletion
        </h2>
        <p className="text-subtle">
          We keep information for as long as your account is active or as needed to provide the
          App, maintain entitlement records, resolve disputes, enforce agreements, and comply with
          legal obligations. Site analytics in Google Analytics are kept for 14 months. You can delete
          your account in the App under Settings &gt; Delete
          Account, or by contacting us. When you delete your account, we will delete or de-identify
          your information within a reasonable period, except where retention is legally required or
          necessary for security, fraud prevention, or financial recordkeeping, such as records of
          payments to coaches.
        </p>
      </section>

      <section id="choices" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">8. Your Choices and Rights</h2>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>You can update certain profile details from within the App.</li>
          <li>You can turn push notifications off in your iPhone or iPad settings.</li>
          <li>
            You can manage or cancel subscriptions through the App Store and use the App&apos;s restore
            purchases flow when available.
          </li>
          <li>You can delete your account at any time in the App under Settings &gt; Delete Account.</li>
          <li>
            You can turn Site analytics on or off under Cookie settings in the Site footer, send a
            Global Privacy Control signal from your browser, or use Google&apos;s Analytics opt-out
            browser add-on. You can turn off ad personalisation in your Google account settings.
          </li>
          <li>
            You can request access, correction, or deletion by contacting{' '}
            <a
              href="mailto:operation@perflection.ai"
              className="font-bold text-green hover:text-ink"
            >
              operation@perflection.ai
            </a>
            .
          </li>
        </ul>
      </section>

      <section id="security" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">
          9. Security and International Processing
        </h2>
        <p className="text-subtle">
          We use reasonable administrative, technical, and organizational safeguards designed to
          protect personal information. No method of transmission or storage is completely secure,
          so we cannot guarantee absolute security. Depending on where you use the App, your data
          may be processed in the United States and other countries where our providers operate.
        </p>
      </section>

      <section id="children" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">10. Children&apos;s Privacy</h2>
        <p className="text-subtle">
          The App is not intended for children under 13. If you believe a child under 13 has
          provided personal information through the App, contact us and we will take appropriate
          steps to investigate and remove the data where required.
        </p>
      </section>

      <section id="changes">
        <h2 className="text-2xl font-display font-bold text-ink">11. Changes to This Policy</h2>
        <p className="text-subtle">
          We may update this Privacy Policy from time to time. If we make material changes, we will
          update the date above and may provide additional notice inside the App when appropriate.
        </p>
      </section>
    </>
  );
};
