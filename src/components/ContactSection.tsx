import { User } from 'firebase/auth';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { PoemLanguage } from '../data/poems';
import { submitReaderNote } from '../services/poemService';

interface ContactSectionProps {
  user: User | null;
  isAuthor: boolean;
  onOpenInbox: () => void;
  onNotify: (message: string) => void;
}

export function ContactSection({
  user,
  isAuthor,
  onOpenInbox,
  onNotify,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [favoriteLanguage, setFavoriteLanguage] = useState<PoemLanguage>('Hinglish');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user?.email) {
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and note before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await submitReaderNote({
        name: trimmedName,
        email: trimmedEmail,
        favoriteLanguage,
        message: trimmedMessage,
      });
      setSubmitted(true);
      onNotify('Your reader note was delivered to Ayesha');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setError(
        msg || 'Could not send right now — feel free to use the email link on the left.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E4DDD3] bg-[#F3EDE4]/45"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E2A4B]">
              Audience Notes
            </p>
            <h2
              id="contact-heading"
              className="font-editorial text-balance mt-2 text-3xl font-medium tracking-tight text-[#1F1A24] sm:text-4xl"
            >
              Send a note to Ayesha
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E5466]">
              Did a couplet stay with you, or would you like to suggest a theme for the
              next verse? Leave a private note here—only Ayesha can read messages sent
              through this form.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#E4DDD3] pt-6">
              {isAuthor && (
                <div>
                  <button
                    type="button"
                    onClick={onOpenInbox}
                    className="inline-flex h-10 items-center gap-2 rounded-md bg-[#1F1A24] px-4 py-2 text-xs font-semibold text-[#FBF8F3] transition-colors hover:bg-[#9E2A4B]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Received Notes (Author Studio)</span>
                  </button>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#5E5466]">
                  Or Email Directly
                </p>
                <a
                  href="mailto:ayeshamaymuna33@gmail.com?subject=Reader%20Note%20—%20Ayesha's%20BookVerse"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#1F1A24] transition-colors hover:text-[#9E2A4B]"
                >
                  <Mail className="h-4 w-4 text-[#9E2A4B]" aria-hidden="true" />
                  <span>ayeshamaymuna33@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E4DDD3] bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10 text-[#9E2A4B]"
                    aria-hidden="true"
                  />
                  <h3 className="font-editorial mt-4 text-2xl font-medium text-[#1F1A24]">
                    Thank you for writing, {name}.
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5E5466]">
                    Your note regarding {favoriteLanguage} poetry has been saved in
                    Ayesha&apos;s private Author Studio inbox.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:ayeshamaymuna33@gmail.com?subject=${encodeURIComponent(
                        `Note from ${name} — Ayesha's BookVerse`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nFavourite Section: ${favoriteLanguage}\n\n${message}`
                      )}`}
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-[#9E2A4B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7E1F3A]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Also Send to Gmail</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-10 items-center rounded-md border border-[#D8CFC3] bg-white px-5 py-2 text-xs font-semibold text-[#1F1A24] transition-colors hover:bg-[#F3EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reader-name"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Your Name
                      </label>
                      <input
                        id="reader-name"
                        type="text"
                        required
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="mt-2 h-10 w-full rounded-md border border-[#E4DDD3] bg-[#FBF8F3] px-3.5 text-sm text-[#1F1A24] placeholder:text-[#8A7F91] focus:border-[#9E2A4B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reader-email"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                      >
                        Email Address
                      </label>
                      <input
                        id="reader-email"
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="reader@example.com"
                        className="mt-2 h-10 w-full rounded-md border border-[#E4DDD3] bg-[#FBF8F3] px-3.5 text-sm text-[#1F1A24] placeholder:text-[#8A7F91] focus:border-[#9E2A4B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="favorite-script"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                    >
                      Favourite Section
                    </label>
                    <select
                      id="favorite-script"
                      value={favoriteLanguage}
                      onChange={(e) => setFavoriteLanguage(e.target.value as PoemLanguage)}
                      className="mt-2 h-10 w-full rounded-md border border-[#E4DDD3] bg-[#FBF8F3] px-3.5 text-sm text-[#1F1A24] focus:border-[#9E2A4B] focus:bg-white focus:outline-none"
                    >
                      <option value="Bangla">Bangla Kobita</option>
                      <option value="Hinglish">Hinglish Shayari</option>
                      <option value="English">English Verse</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reader-message"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#5E5466]"
                    >
                      Message
                    </label>
                    <textarea
                      id="reader-message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share which verse spoke to you or leave a note for Ayesha..."
                      className="mt-2 w-full rounded-md border border-[#E4DDD3] bg-[#FBF8F3] p-3.5 text-sm leading-relaxed text-[#1F1A24] placeholder:text-[#8A7F91] focus:border-[#9E2A4B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#9E2A4B]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#8A7F91]">
                      Private note — only Ayesha can read messages sent here
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-11 items-center gap-2 rounded-md bg-[#9E2A4B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7E1F3A] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E2A4B]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{submitting ? 'Sending...' : 'Send Note'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
