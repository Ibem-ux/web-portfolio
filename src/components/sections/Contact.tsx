import { contactChannels } from "../../data/portfolio";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-parchment-300 px-6 py-20"
    >
      <Reveal>
        <SectionHeading
          id="contact-title"
          kicker="Send word"
          title="Contact"
          intro="The fastest route is GitHub — more channels are being prepared."
        />
        <div className="mx-auto mt-10 max-w-xl">
          <ul className="flex flex-col gap-3">
            {contactChannels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${channel.label}: ${channel.handle} (opens in a new tab)`}
                  className="flex min-h-14 items-center justify-between gap-4 rounded-md border border-parchment-300 bg-parchment-100 px-5 py-4 transition-colors hover:border-candle-600"
                >
                  <span className="font-display text-sm uppercase tracking-widest text-ink-900">
                    {channel.label}
                  </span>
                  <span className="text-ink-500">{channel.handle}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-ink-500 italic">
            Email and LinkedIn will join the roster soon.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
