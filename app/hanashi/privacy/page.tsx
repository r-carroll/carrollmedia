import type { Metadata } from 'next'
import { Section } from '@/components'

export const metadata: Metadata = {
  title: 'Hanashi Privacy Policy',
  description: 'What the Hanashi language app keeps on your iPhone or PC, what leaves it, and how to delete it.',
  alternates: { canonical: '/hanashi/privacy' },
}

const contact = 'privacy@carrollmedia.dev'

const heading = { margin: 'var(--space-2xl) 0 var(--space-sm)' }
const subheading = { margin: 'var(--space-lg) 0 var(--space-xs)' }
const body = { color: 'var(--color-muted-foreground)', margin: '0 0 var(--space-md)', maxWidth: '65ch' }
const list = { ...body, paddingLeft: 'var(--space-lg)' }

export default function HanashiPrivacyPage() {
  return (
    <Section frame={101} label="Hanashi" meta={'VERSION 3\nEFFECTIVE\nDECEMBER 31, 2026'}>
      <h1 className="text-h1" style={{ margin: '0 0 var(--space-lg)' }}>Hanashi Privacy Policy</h1>

      <p className="text-body" style={body}>
        Hanashi helps you learn a language from your own conversations. It reads the calls you choose,
        finds words you reached for or were taught, and turns them into review cards. This policy says
        what Hanashi keeps, what leaves your device, and how to delete it. It covers Hanashi for iPhone
        and Hanashi for Windows.
      </p>
      <p className="text-body" style={body}>
        Hanashi is made by CarrollMedia, LLC (&ldquo;we&rdquo;).
      </p>

      <h2 className="text-h3" style={heading}>The short version</h2>
      <ul className="text-body" style={list}>
        <li>
          What Hanashi keeps stays on your iPhone or PC. We receive some of it only if you choose to share
          trial data (section 4).
        </li>
        <li>
          On iPhone, Hanashi sends a call&apos;s text to Apple&apos;s Private Cloud Compute to read it, which
          doesn&apos;t keep it. On Windows, calls are read by models that run on your PC, and the text
          doesn&apos;t leave it.
        </li>
        <li>Hanashi never sends audio anywhere.</li>
        <li>Hanashi reads a call with a partner, or records their side, only after you tell it your partner agreed.</li>
        <li>You can see everything Hanashi keeps, and delete it all, in Your data.</li>
        <li>
          No ads, no tracking, and nothing is sold. The only usage information the app sends us is trial data
          you choose to share.
        </li>
      </ul>

      <h2 className="text-h3" style={heading}>1. Where your conversations come from</h2>
      <p className="text-body" style={body}>
        <strong>Granola.</strong> If you connect your Granola account, Hanashi lists your Granola meetings
        from the last 60 days by name and date only. It fetches a meeting&apos;s transcript only after you
        mark it as a practice call and confirm your partner agreed (section 3). Hanashi doesn&apos;t change
        anything in Granola. Granola&apos;s own privacy policy covers what Granola records and keeps.
      </p>
      <p className="text-body" style={body}>
        <strong>Your own recordings on iPhone.</strong> Hanashi records you through your iPhone&apos;s
        microphone while you wear headphones for the call, so it hears only you. Apple&apos;s speech
        recognition turns the recording into text on your iPhone.
      </p>
      <p className="text-body" style={body}>
        <strong>Your own recordings on Windows.</strong> Hanashi records your microphone. It records the
        PC&apos;s sound, which is the other side of the call, only after you confirm your partner agreed,
        and keeps the two as separate tracks. Speech recognition (Whisper) runs on your PC to turn them
        into text.
      </p>

      <h2 className="text-h3" style={heading}>2. What Hanashi keeps on your device</h2>
      <ul className="text-body" style={list}>
        <li><strong>Calls read:</strong> for each call, when it was read and the words found, each with its line numbers and one short quote. Not the Granola transcript.</li>
        <li><strong>Your deck:</strong> your cards. Each card has one sentence from the call it came from, which may be something your partner said.</li>
        <li><strong>Reviews and corrections:</strong> your grades, fixes and the moments you explained. Your review schedule is rebuilt from these.</li>
        <li><strong>What calls said about your cards:</strong> words you used or heard again in later calls, with line numbers.</li>
        <li><strong>Practice calls you chose:</strong> which calls are practice, and when you said your partner agreed.</li>
        <li><strong>Your recordings:</strong> audio you recorded and its transcript. On Windows, this includes your partner&apos;s side when they agreed.</li>
        <li><strong>Usage log:</strong> how many model requests each read took. No words from calls.</li>
        <li><strong>Granola sign-in:</strong> a sign-in token, kept in the iPhone&apos;s Keychain or in Windows Credential Manager.</li>
        <li><strong>Models (Windows only):</strong> the language and speech model files Hanashi downloads to read calls. They contain nothing of yours.</li>
      </ul>
      <p className="text-body" style={body}>
        Hanashi doesn&apos;t keep the transcript of a Granola call. It fetches it again if you ask to see a
        word in the call, and keeps it only while the app is open.
      </p>
      <p className="text-body" style={body}>
        <strong>Backups.</strong> On iPhone, this data is included in your device backups (to iCloud or a
        computer) if you have backups turned on. On Windows, it&apos;s included in any backup you make of
        your user folder. Those backups are controlled by you and by Apple or Microsoft.
      </p>

      <h2 className="text-h3" style={heading}>3. Your partner</h2>
      <p className="text-body" style={body}>
        A call has two people in it. Before Hanashi reads a call with a partner, or records their side on
        Windows, it asks whether your partner agreed and gives you a short message to send them in their
        language. Until you confirm, the call is never fetched, read or recorded beyond your own
        microphone. You can record agreement for one call, or for every call with the same name (a regular
        tutor, for example).
      </p>
      <p className="text-body" style={body}>
        If your partner changes their mind, tap My partner said no on that call. Hanashi deletes what it
        found in the call, and asks whether to delete the cards made from it (the default) or keep them
        marked as from a withdrawn call.
      </p>
      <p className="text-body" style={body}>
        On iPhone, a call&apos;s text, including your partner&apos;s side, is sent to Private Cloud Compute
        to be read (section 4). On Windows, it doesn&apos;t leave your PC. On both, your partner&apos;s words
        are kept only as the words found, short quotes and card sentences above, and in recordings you made
        with their agreement. If you share trial data, the words found can include words your partner used,
        but never their sentences.
      </p>

      <h2 className="text-h3" style={heading}>4. What leaves your device</h2>
      <h3 className="text-label" style={subheading}>iPhone</h3>
      <ul className="text-body" style={list}>
        <li>
          <strong>To Apple&apos;s Private Cloud Compute</strong>, when a call is read: the text of the call
          (both sides for a Granola call, only you for your own recording), so Apple&apos;s model can find
          your words. Private Cloud Compute is designed so the text is used only for that request, isn&apos;t
          kept, and isn&apos;t available to Apple. See{' '}
          <a href="https://security.apple.com/blog/private-cloud-compute/" className="cm-link">Apple&apos;s description of Private Cloud Compute</a>.
        </li>
        <li><strong>To Granola</strong>, when you connect it: Hanashi signs in with your Granola account and asks for your meeting list and the transcripts of your practice calls.</li>
      </ul>
      <h3 className="text-label" style={subheading}>Windows</h3>
      <ul className="text-body" style={list}>
        <li><strong>To Granola</strong>, as on iPhone.</li>
        <li>
          <strong>To Hugging Face</strong>, when you download models: Hanashi asks Hugging Face for the model
          files that fit your PC. Like any download, this tells Hugging Face your IP address and which
          files you asked for. Nothing of yours is sent.
        </li>
        <li>Calls are read on your PC. Their text isn&apos;t sent to us, to Apple, or to any other service.</li>
      </ul>
      <p className="text-body" style={body}>
        <strong>Nothing else, unless you choose to share trial data.</strong> Hanashi doesn&apos;t send
        audio, contacts or location to us or anyone else.
      </p>

      <h3 className="text-label" style={subheading}>Optional trial data, on iPhone and Windows</h3>
      <p className="text-body" style={body}>
        Hanashi is in a trial, and you can choose to share how it goes. Nothing is shared unless you choose
        Share once a week, during setup or in Your data, or tap Send my data. You can turn weekly sharing
        off at any time. Hanashi works the same either way.
      </p>
      <p className="text-body" style={body}>What is sent:</p>
      <ul className="text-body" style={list}>
        <li>A random ID for this install instead of your name. A new one is made if you delete your data.</li>
        <li>Counts, such as days opened, calls read each week, cards suggested and kept, and reviews.</li>
        <li>Your languages, level, pace and whether you record calls or use Granola, the app version, and whether it&apos;s iPhone or Windows.</li>
        <li>For each call read: its ID, its dates, and the words and short phrases found, with their meanings, line numbers and why each was picked.</li>
        <li>
          Your answers and corrections on those words, with the time of each, including a word you typed
          because Hanashi missed it. For a mistake it suggested correcting, only the kind (such as
          &ldquo;preposition&rdquo;), the name of the rule and your answer. For a stronger word it
          suggested, the suggested word, its meaning and your answer.
        </li>
      </ul>
      <p className="text-body" style={body}>
        What is never sent: recordings, transcripts, sentences or quotes from a call (yours or your
        partner&apos;s), call titles, and what you typed to explain a moment.
      </p>
      <p className="text-body" style={body}>
        Trial data goes to a server we run on Cloudflare, and is stored there. We use it to see which words
        helped and to improve Hanashi. Like any internet connection, sending it shows Cloudflare your IP
        address; we don&apos;t store it with your trial data. If your copy of the Windows app has nowhere to
        send trial data, it offers Save my data to a file instead. The file stays on your PC unless you send
        it to someone yourself.
      </p>
      <p className="text-body" style={body}>
        <strong>Test builds.</strong> If you test Hanashi through Apple&apos;s TestFlight or the Microsoft
        Store, Apple or Microsoft may send us crash reports and any feedback you choose to send, under
        their terms. These don&apos;t include your conversations.
      </p>

      <h2 className="text-h3" style={heading}>5. Deleting your data</h2>
      <p className="text-body" style={body}>
        Your data in Hanashi lists everything above. Delete all my data removes all of it from your device
        and signs you out of Granola. It can&apos;t be undone. Your calls stay in Granola. On Windows,
        downloaded models stay until you uninstall the app or delete them.
      </p>
      <p className="text-body" style={body}>
        Deleting the app also deletes its data: on iPhone and for the Microsoft Store version, when you
        uninstall it. If you run the Windows version from a zip, delete its folder and the Hanashi folder in
        your local app data folder. Backups made before you deleted are kept or removed according to your
        backup settings.
      </p>
      <p className="text-body" style={body}>
        Delete all my data doesn&apos;t remove trial data you already sent. To have us delete it, email{' '}
        <a href={`mailto:${contact}`} className="cm-link">{contact}</a> with your random install ID. The ID is
        in the file you get when you save a copy of your trial data, so save one before you delete your data
        from the device. If you never shared trial data, we have nothing of yours to delete except crash
        reports and feedback sent through TestFlight or the Microsoft Store, which we&apos;ll also delete if
        you ask.
      </p>

      <h2 className="text-h3" style={heading}>6. Children</h2>
      <p className="text-body" style={body}>
        Hanashi is not meant for children under 16, and we don&apos;t knowingly collect data from them.
      </p>

      <h2 className="text-h3" style={heading}>7. Your rights</h2>
      <p className="text-body" style={body}>
        Depending on where you live, you may have rights to see, correct or delete personal data, or to
        object to its use. For what&apos;s on your device, you can do most of this yourself in Your data. For
        trial data you shared, or anything else, email us.
      </p>

      <h2 className="text-h3" style={heading}>8. Changes</h2>
      <p className="text-body" style={body}>
        If this policy changes, we&apos;ll update this page and its effective date, and tell you in the app
        before the change applies to you.
      </p>

      <h2 className="text-h3" style={heading}>Contact</h2>
      <p className="text-body" style={body}>
        CarrollMedia, LLC, Columbus, OH
        <br />
        <a href={`mailto:${contact}`} className="cm-link">{contact}</a>
      </p>
    </Section>
  )
}
