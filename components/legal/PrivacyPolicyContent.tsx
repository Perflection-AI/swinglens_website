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
          chat with the App&apos;s AI coach, use Match to meet other golfers, use Community, play a round of golf with the App, connect with a coach
          or share reports with one, invite students or send them videos and feedback as a coach,
          pay a coach for a review or receive payouts as a coach, purchase digital entitlements in
          the App, receive emails from us, or contact support. It also covers our website,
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

        <h3 className="mt-6 text-xl font-display font-bold text-ink">
          Golf profile and setup answers
        </h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            Answers you give when you set up the App or later, such as your golf goals, your level,
            how long you have played, how often you practice, who you play with, roughly what you
            spend on golf each year, other sports you play, and any physical limitations you choose
            to mention.
          </li>
          <li>
            Answers you give after a report, such as how confident you feel about your swing and
            which shots you are hitting.
          </li>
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
          <li>
            Videos, notes, and voice-over feedback a coach sends you, and messages you exchange with
            your coach in the App.
          </li>
          <li>
            Messages you send to the App&apos;s AI coach, and a short summary of your goals and
            progress that the AI coach keeps so it can remember them in later conversations.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">
          Information coaches give us about students
        </h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            A coach can type a person&apos;s email address to invite them or to send them a video or
            feedback. We store that address with the invitation and use it to send the email
            described in Section 3.
          </li>
          <li>
            If that address has no SneakySwing account, we set aside an account for it and email a
            sign-in link and a starting password, so the person can join from the email. Every later
            invitation to that address repeats the same link and password. The account is created only
            if the person uses the link or signs in with that password, and both stop working 7 days
            after the latest invitation email.
          </li>
          <li>
            A coach can save a nickname and a contact phone number for each of their students. These
            are stored with that coach&apos;s link to the student and shown to that coach.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Match</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            If you use Match, the swing you pick for your Match card, the town or ZIP code you type
            as your area (we store the town&apos;s name and the rough location of its center, not
            your address or GPS location), your level if you choose to show it, and an optional bio.
            Your card also shows your display name.
          </li>
          <li>
            That you confirmed you are 18 or older, and when. We do not ask for your birthday. Older
            versions of the App asked for it to check your age; we did not store it.
          </li>
          <li>Which golfers you like or pass on, your matches, and the messages you send in Match.</li>
          <li>
            Reports and blocks you make: the reason you pick, any details you write, and a copy of
            the reported golfer&apos;s card as it was at that moment.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Rounds of golf</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            If you play a round in the App, we save the course, the tee, when you played, and the
            scorecard: scores, putts, fairways, greens, and penalties, and the names you type for
            the people you play with.
          </li>
          <li>
            Your location, only if you allow it. During a round the App uses it to show how far you
            are from the green, also while your phone is locked or in your pocket. This is worked
            out on your phone. We do not receive or store where you are, except for the one spot
            included in a problem report you send.
          </li>
          <li>
            The clubs you carry and how far you hit them, if you tell us.
          </li>
          <li>
            If you ask us for a course map, the course and what you write.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">The caddie and your microphone</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            With Live Caddie on, the microphone stays on during a round so you can ask questions
            without touching your phone. It is on until you turn it off. Your phone turns the sound
            into words itself. We do not record the sound or send it anywhere.
          </li>
          <li>
            When your question needs our AI, it is sent as text, together with the hole, the
            distances on your screen, your clubs, your score so far, and a short summary of what the
            App knows about your golf, such as your coach&apos;s notes and your own answers. We do
            not add your location or the names of the people you play with.
          </li>
          <li>
            A sentence is sent only if it starts with the caddie&apos;s name or sounds like a
            question for a caddie. Everything else is ignored: it is not sent or kept. Because the
            microphone hears people near you, a question someone else asks could be sent in the same
            way.
          </li>
          <li>
            After a round in which you talked with the caddie, your questions and its answers are
            sent once to write a short note, such as &quot;working on tempo.&quot; We keep the note,
            not the conversation. The caddie and the AI coach can use it later.
          </li>
          <li>
            The App also uses the microphone when you record a swing video or a voice note, send a
            voice message, or speak instead of typing. Recordings you make this way are saved with
            the video or message they belong to.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Problem reports</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            When you tell the App something is wrong, we receive your words, a picture of your
            screen, a photo if you add one, and details that help us find the cause: the last
            screens and buttons you used, the last few minutes of the App&apos;s technical log, and
            your phone&apos;s model, iOS version, connection, free space, language, and time zone.
          </li>
          <li>
            If you are playing a round, the report also has the course and hole, where you were
            standing, the distances shown, your last questions to the caddie, and your own
            scorecard.
          </li>
          <li>
            Our team receives the report by email with your name and email address. You can undo a
            report for a few minutes after you send it.
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-display font-bold text-ink">Community</h3>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            What you post and write: swings you post, captions, comments, cheers, groups and
            challenges you join, and the messages, photos, videos, voice messages, and swings you
            send to friends and groups.
          </li>
          <li>
            Your friends and friend requests, your friend code, your home course or range if you add
            it, who you block, and what you report. When you report something, our team receives it
            by email with the reported content.
          </li>
          <li>
            Your answer when we ask whether you are 18 or older.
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
            Product analytics (such as which features you use; in your first week, the order of the buttons and screens you tap and the time between them, by button name only, never what you type or what is on the screen; and, if you tell us, how you heard
            about SneakySwing), crash reports, and support communications that help us debug and
            improve the App.
          </li>
          <li>
            How you found the App: the ad, link, or QR code that led to your install, when you
            installed and opened the App, that you created an account and how you signed up (such
            as Apple, Google, or email), when your first swing was uploaded and when its analysis started, when you paid for something in the App and how much (a trial, subscription, renewal, or coach review; not which plan or item), for coaches when a golfer first paid you for a review (not how much), our internal account number, your IP address, device and
            iOS details, and, only if you tap Allow when iPhone asks about tracking, your
            device&apos;s advertising identifier.
          </li>
          <li>
            Recordings of the App&apos;s first screens (the welcome screens, and where you choose to log in or sign up and whether you&apos;re a golfer or a coach), of the screens between a golfer&apos;s sign-up and their first swing analysis, and of a new coach&apos;s first week on screens with no golfer on them (Home before your first student, your review price, your own page, and your own reference clips), so we can see where new people get stuck. Text, pictures, and videos are covered before anything leaves your phone. We never record the screens where you type an email, password, or code, or any chat, camera, video, or screen that shows a golfer to a coach.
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
          <li>
            The pages you open, whether you read about the App&apos;s features, and whether you
            tap a download button, together with Meta&apos;s cookies, your IP address, and your
            browser type, which Meta Pixel sends to Meta.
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
          <li>
            To connect students and coaches: to deliver the invitations, videos, and feedback a coach
            sends, and to show a connected coach the details described in Section 4.
          </li>
          <li>
            To send service messages: push notifications, and emails such as sign-up and
            password-reset codes, coach account notices, a coach&apos;s invitation to join them on
            SneakySwing, and notices that a coach has shared something with you, or that you have a
            new match or message in Match.
          </li>
          <li>
            To run Match: to show your card to golfers near you and theirs to you, create matches,
            deliver Match messages, and review reports.
          </li>
          <li>To respond to support requests.</li>
          <li>To detect fraud, protect the App, and troubleshoot crashes or performance issues.</li>
          <li>To understand product usage and improve App quality and user experience.</li>
          <li>
            To understand how people find and use the Site, which sources and campaigns bring visitors
            who download the App, and how our ads perform.
          </li>
          <li>
            To measure which ads, links, creators, and events bring people who install the App and
            create an account, and to show our ads to people who are more likely to want it.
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
            <strong>Google:</strong> for Google Sign-In; Google Gemini models, which help write
            reports (and may receive a shortened copy of your swing video for this), AI coach
            replies, summaries of coach voice-overs, and translations; Google Cloud, which runs our
            motion-analysis models; and Google Workspace, which sends our emails. Google also answers questions to the caddie and writes the short note after a round. It receives the text described under &quot;The caddie and your microphone,&quot; never sound.
          </li>
          <li>
            <strong>OpenAI:</strong> to write swing reports. We send still frames from your swing
            video, motion data measured from it, and the instructions for the report. OpenAI also helps make your 3D swing video. We send still pictures from your swing video to find the club and the ball, and to see what you are wearing and the color of your hair and skin, so the 3D figure looks like you.
          </li>
          <li>
            <strong>Groq:</strong> to turn the spoken voice-over in a coach&apos;s video feedback into
            text.
          </li>
          <li>
            <strong>Supabase:</strong> to store and run the AI coach chat, its memory of your goals,
            your golf profile and setup answers, and the profile view a connected coach sees.
          </li>
          <li>
            <strong>Firebase:</strong> for push messaging and crash reports (Firebase Crashlytics).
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
            <strong>PostHog:</strong> for product analytics about App and Site usage. We use PostHog to understand feature usage, quality, and where visitors come from,
            including the App recordings described in Section 2. We do not use PostHog data to
            target ads.
          </li>
          <li>
            <strong>Google Analytics:</strong> for Site analytics, including Google signals, which
            lets Google add aggregated reports such as cross-device use and demographics for visitors
            signed in to a Google account who allow ad personalisation in their Google settings. We
            also use it to measure how our ads perform. We do not let Google use Site data for remarketing or
            personalised ads.
          </li>
          <li>
            <strong>Microsoft Clarity:</strong> for Site session recordings and heatmaps, only after
            you tap OK or Accept in the Site&apos;s analytics banner. It never runs on our invite, share,
            or login link pages.
          </li>
          <li>
            <strong>Meta, on the Site:</strong> for Meta Pixel on the Site, which tells Meta about
            the visits described in Section 2. Meta uses this to measure our ads on Facebook and
            Instagram and to choose who sees them, and may also use it under its own privacy
            policy. Meta Pixel never runs on our invite, share, login, or legal pages.
          </li>
          <li>
            <strong>AppsFlyer:</strong> to tell us which ad, link, or QR code an install came
            from. AppsFlyer receives the "How you found the App" details in Section 2. It also
            learns the first time you do certain things in the App: for golfers, recording, uploading, or analyzing a swing, coming back on a second day, starting a practice session, looking for a coach, asking a coach to connect, getting connected to a coach, sending a coach a swing or a message, opening Match, making a Match profile, getting a match, adding a friend, messaging another golfer, posting or commenting, joining a group, opening Play, starting or finishing a round, asking the caddie, or chatting with Sneakie; and for coaches, recording an explanation or a demo, annotating a swing, adding a reference video, sending feedback, inviting a golfer, getting a student, commenting on a golfer&apos;s post, posting a lesson clip, offering a free review, setting up payouts, or getting a first paid review. It also learns when you reach one of a few milestones. For golfers: you uploaded a swing and used the App on a few different days in your first week, or on at least two days a week for two weeks in a row. For coaches: you got a first student or saved a first video, or you coached in the App two weeks in a row. It learns only that it happened, and for a payment how much was paid. It does not receive your swing videos, scores,
            reports, or chats.
          </li>
          <li>
            <strong>Meta and TikTok, for the App:</strong> if you tap Allow when iPhone asks about
            tracking, AppsFlyer can tell Meta and TikTok that the App was installed or opened, an account was created, and a trial, subscription, renewal, or other purchase was made and how much was paid (not which plan or item). It can also tell them the first time you do these things. For golfers: recording, uploading, or analyzing a swing, coming back on a second day, starting a practice session, looking for a coach, asking a coach to connect, getting connected to a coach, sending a coach a swing or a message, opening Match, making a Match profile, getting a match, adding a friend, messaging another golfer, posting or commenting, joining a group, opening Play, starting or finishing a round, asking the caddie, or chatting with Sneakie. For coaches: recording an explanation or a demo, annotating a swing, adding a reference video, sending feedback, inviting a golfer, getting a student, commenting on a golfer&apos;s post, posting a lesson clip, offering a free review, or getting a first paid review (not how much). It can also tell them when you reach one of the milestones described under AppsFlyer above. It never tells them what you wrote, who it was with, or what is in your swings. All of this goes with your device&apos;s advertising identifier, so they can count which
            ads worked and improve who sees our ads. If you tap Ask App Not to Track, or were
            never asked, we tell them nothing about you; Apple gives them anonymous ad results
            only.
          </li>
          <li>
            <strong>Coaches you are connected with:</strong> you connect with a coach when you accept
            their invitation, enter their coach code, ask to join them, or open their share link in
            the App and confirm. A connected coach can see your name, display name, email address,
            avatar, and bio; the golf profile and setup answers described in Section 2; the reports,
            swings, and sessions you share with them; and payment details such as the amount and date
            when you pay them for a review.
          </li>
          <li>
            <strong>People a coach invites:</strong> when a coach invites you or sends you something
            by email, the email shows the coach&apos;s name, the coach&apos;s invite code, and up to
            three preview pictures of what they shared.
          </li>
          <li>
            <strong>Anyone with a share link:</strong> a coach can create a link to a video or
            feedback (a perflection.ai address starting with /f/). Anyone who has the link can open a
            page that shows a still picture, the title, the first few words of the coach&apos;s note,
            and the coach&apos;s name, and can open the link in the App to add that video or feedback
            to their own account. Share these links only with the people you mean them for.
          </li>
          <li>
            <strong>Other golfers in Match:</strong> while your Match card is on, other golfers who use Match can see it. We show golfers near you first, then golfers farther away. They can see your display name, the swing you picked
            (and play it), your level if you show it, your area as you typed it with a rough distance
            in miles, and your bio. Golfers you match with keep seeing your card while the match
            lasts and can read the messages you send them. Other golfers never see your email address, exact location, or swings you have not posted or sent to them. A golfer you report is not told who reported them.
          </li>
          <li>
            You choose who sees each post: everyone, friends, or only you. If you are 18 or older,
            new posts start as visible to everyone, and you can change that. People who can see a
            post can see your name, picture, and level.
          </li>
          <li>
            If you are 18 or older, other golfers can find you by your display name and may see you
            as a suggested friend. You can turn off suggestions and limit who can send you friend
            requests.
          </li>
          <li>
            Friends can see your practice, such as how many swings you hit this week, unless you
            turn it off. They never see your AI scores.
          </li>
          <li>
            Unless you turn off offers from coaches, coaches who don&apos;t know you yet can see a
            short form of your display name (such as &quot;Alex K.&quot;), your level, your area and
            rough distance if you have a Match card, how often you practice, and up to three things
            your swing reports say to work on. They cannot see your reports, or swings you have not
            posted. Golfers who tell us they are under 18 are never shown.
          </li>
          <li>
            If you are a coach, your public coach page is visible to golfers once you are verified,
            unless you hide it.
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
          brokers. We link App data with other companies&apos; data for advertising only if you tap Allow
          when iPhone asks about tracking, and only as described above. We never send ad companies
          your name, email address, exact location, height, weight, swing videos, scores, reports, or
          messages from the App, and we send them nothing about App users we know are under 18.
          Some US state laws call letting Meta use Site visits for ads "sharing" or "targeted
          advertising"; you can opt out under Cookie settings in the Site footer or with a Global
          Privacy Control signal. Site analytics are described in Section 5.
        </p>
      </section>

      <section id="cookies" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">
          5. Cookies and Tracking Technologies
        </h2>
        <p className="text-subtle">
          <strong>On the Site.</strong> We use Google Analytics and PostHog to measure visits, Meta Pixel to measure our ads,
          and Microsoft Clarity for session recordings. What runs depends on where your browser
          says you are:
        </p>
        <ul className="list-disc space-y-2 pl-6 text-subtle">
          <li>
            <strong>Europe (the EU and EEA, the United Kingdom, and Switzerland):</strong> nothing
            optional runs until you tap Accept. If you decline, Google Analytics sets no cookies and
            receives only cookieless counts, and PostHog, Meta Pixel, and Clarity do not
            load.
          </li>
          <li>
            <strong>Everywhere else:</strong> Google Analytics, PostHog, and Meta Pixel run
            from your first visit, and the banner tells you so. Tap Opt out to turn them off; Clarity runs only if you tap OK.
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
          feature usage, and service quality. Most of those tools are used only to operate and improve the App. AppsFlyer is
          different: it measures which ads and links bring people to the App. iPhone asks new
          golfers and coaches once whether the App may track them. If you tap Allow, AppsFlyer can use your
          device&apos;s advertising identifier and tell Meta and TikTok about your install, sign-up, first swing, return visit, purchases, and the other first times listed under Meta and TikTok in Section 4. If you do not, it does neither. The App works the same either way.
        </p>
      </section>

      <section id="ai" className="mb-8">
        <h2 className="text-2xl font-display font-bold text-ink">6. AI Processing</h2>
        <p className="text-subtle">
          SneakySwing includes AI-assisted analysis features. To provide those features, we may send
          the video, report context, motion data, and prompts required for the analysis workflow to
          our backend and to our AI service providers named in Section 4 (OpenAI, Google, and Groq).
          We use this processing to generate swing feedback, summaries, and related App features, not
          for advertising.
        </p>
        <p className="text-subtle">
          Google also answers questions to the caddie and writes the short note after a round. It
          receives the text described under &quot;The caddie and your microphone,&quot; never sound.
          OpenAI also helps make your 3D swing video. We send still pictures from your swing video
          to find the club and the ball, and to see what you are wearing and the color of your hair
          and skin, so the 3D figure looks like you.
        </p>
        <p className="text-subtle">
          When you chat with the AI coach, we keep the conversation and a short summary of your goals
          and progress, so the AI coach can pick up where you left off. To answer you, the AI coach
          may also read your golf profile and setup answers, your answers after reports, the swing
          report you are asking about, and notes your coach has sent you.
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
        <p className="text-subtle">
          When a coach invites an email address, we keep the invitation (the address, the coach, and
          whether it was accepted or declined) so the coach can see where it stands and so it can be
          matched if that person signs up later. The coach can withdraw it, and the person it was
          sent to can ask us to delete it by contacting us.
        </p>
        <p className="text-subtle">
          Match messages stay after a match ends (when either of you removes or blocks the other), so
          we can review reports. Neither of you can send new messages in that chat. We keep reports,
          with the copy of the reported card, to enforce our Terms and keep Match safe. If you delete
          your account, your Match card is taken down and your matches end, so other golfers no longer
          see you.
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
            You can accept or decline a coach&apos;s invitation in the App. If you do not want emails
            from a coach who invited you, contact us.
          </li>
          <li>
            In Match, you can edit your card or pause it at any time so nobody sees it, remove a
            match, and report or block another golfer.
          </li>
          <li>
            You can turn off Live Caddie when you set up a round. You can turn off the microphone,
            speech recognition, or location for the App at any time in iPhone Settings. You can
            still keep score without them.
          </li>
          <li>
            You can delete a round, a post, or a comment in the App. To have a caddie note or a
            problem report deleted, contact us.
          </li>
          <li>
            You can change who sees your posts and your practice, who can send you friend requests,
            and whether coaches can find you, in your Community settings.
          </li>
          <li>
            You can turn Site analytics and Meta Pixel on or off under Cookie settings in the Site footer, send a
            Global Privacy Control signal from your browser, or use Google&apos;s Analytics opt-out
            browser add-on. You can turn off ad personalisation in your Google account settings.
          </li>
          <li>
            You can change whether the App may track you at any time in iPhone Settings &gt;
            Privacy &amp; Security &gt; Tracking.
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
          steps to investigate and remove the data where required. Match is only for people 18 and older, and we aim our ads at people 18 and older.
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
