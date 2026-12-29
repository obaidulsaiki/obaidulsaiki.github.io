'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileText,
  Fingerprint,
  FlaskConical,
  Github,
  GraduationCap,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
  type LucideIcon,
} from 'lucide-react';
import PixelSprite from '@/components/common/PixelBunny';
import { profileData } from '@/data/profile';

type InquiryMode = 'research' | 'hiring';
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ReasonOption {
  id: string;
  label: string;
}

const RESEARCH_REASONS: ReasonOption[] = [
  { id: 'co-authorship', label: 'Paper Co-authorship' },
  { id: 'dataset-access', label: 'Dataset / Model Evaluation' },
  { id: 'joint-grant', label: 'Joint Research Proposal' },
  { id: 'peer-review', label: 'Peer Review & Discussion' },
  { id: 'general-research', label: 'General Research Chat' },
];

const HIRING_REASONS: ReasonOption[] = [
  { id: 'full-time', label: 'Full-Time AI Engineer Role' },
  { id: 'contract-project', label: 'Contract / Project Collaboration' },
  { id: 'tech-interview', label: 'Technical Interview Invitation' },
  { id: 'founding-engineer', label: 'Founding / Core AI Team Role' },
  { id: 'recruiter-inquiry', label: 'Recruiter / Talent Sourcing' },
];

const TRACKS: Record<
  InquiryMode,
  { track: string; question: string; title: string; text: string; icon: LucideIcon }
> = {
  research: {
    track: 'Academic Track',
    question: 'Want to Collaborate in Research?',
    title: 'Research Collaboration & Co-Authorship',
    text: 'Open to joint papers in Brain Tumor MRI, Skin Lesion Vision-KAN, and EEG Signal Processing.',
    icon: FlaskConical,
  },
  hiring: {
    track: 'Industry Track',
    question: 'Looking to Hire in AI Engineering?',
    title: 'AI Engineer & Machine Learning Recruitment',
    text: 'Available for full-time, founding, or contract roles in Computer Vision, Deep Learning, and Full-Stack AI.',
    icon: Briefcase,
  },
};

const field =
  'w-full rounded-xl border-[1.5px] border-surface-border bg-white px-4 py-3 text-base text-ink-primary transition placeholder:text-ink-subtle/80 hover:border-ink-subtle focus:border-accent-primary focus:outline-none focus:ring-4 focus:ring-accent-primary/10';

/** True when the text holds something I can reply to: an email, a phone number or a profile link. */
function isReachable(contact: string) {
  const hasEmail = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/.test(contact);
  const hasLink = /(https?:\/\/|www\.)\S+\.\S+|[\w-]+(\.[\w-]+)+\/\S+/i.test(contact);
  const hasPhone = /\+?\d(?:[\s().-]*\d){6,}/.test(contact);
  return hasEmail || hasLink || hasPhone;
}

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[0.9375rem] font-semibold">
      {children} {required && <span className="text-accent-primary">*</span>}
    </label>
  );
}

/** Small round copy button that turns into a tick. */
function CopyButton({ copied, onClick, label }: { copied: boolean; onClick: () => void; label: string }) {
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={copied ? 'Copied' : 'Copy'}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
    >
      <Icon className="h-[18px] w-[18px]" strokeWidth={copied ? 3 : 2} aria-hidden="true" />
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
}

export default function ContactPage() {
  const [mode, setMode] = useState<InquiryMode>('research');

  // Form states
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [selectedReason, setSelectedReason] = useState<string>(RESEARCH_REASONS[0].label);
  const [customReason, setCustomReason] = useState('');
  const [messageBody, setMessageBody] = useState('');

  // Submission states
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Links such as /contact/?for=hiring open the matching track.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('for') === 'hiring') {
      setMode('hiring');
      setSelectedReason(HIRING_REASONS[0].label);
    }
  }, []);

  // The form is tall, so bring the thank-you message into view once it is sent.
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (status === 'success') panelRef.current?.scrollIntoView({ block: 'start' });
  }, [status]);

  // Copy feedback states
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  const email = profileData.socials.email;
  const phoneFormatted = profileData.socials.phoneFormatted || '+880 1883-440377';
  const whatsAppLink = `https://wa.me/8801883440377?text=${encodeURIComponent(
    'Hi Obaidul, I came across your portfolio and would like to connect.'
  )}`;

  const handleModeSwitch = (newMode: InquiryMode) => {
    setMode(newMode);
    setSelectedReason(
      newMode === 'research' ? RESEARCH_REASONS[0].label : HIRING_REASONS[0].label
    );
    setCustomReason('');
    setErrorMessage('');
  };

  const activeReason = customReason.trim() ? customReason.trim() : selectedReason;
  const activeCategory = mode === 'research' ? 'Research Collaboration' : 'AI Engineering Hire';

  const fullMailtoLink = `mailto:${email}?subject=${encodeURIComponent(
    `[${activeCategory}] ${activeReason} — ${senderName || 'Inquirer'}${
      senderOrg ? ` (${senderOrg})` : ''
    }`
  )}&body=${encodeURIComponent(
    `Hi Obaidul,\n\n${
      messageBody ||
      (mode === 'research'
        ? 'I would like to discuss a research collaboration opportunity with you.'
        : 'We are reaching out regarding an AI Engineering opportunity that matches your background.')
    }\n\n---\nSender: ${senderName || 'Name'}\nAffiliation / Company: ${
      senderOrg || 'Not specified'
    }\nContact Info: ${senderContact || 'Not specified'}\nTopic: ${activeReason}`
  )}`;

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(phoneFormatted);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const copyStructuredNote = () => {
    const formatted = `To: ${email}
Subject: [${activeCategory}] ${activeReason} — ${senderName || 'Inquirer'}${
      senderOrg ? ` (${senderOrg})` : ''
    }

Hi Obaidul,

${
  messageBody ||
  (mode === 'research'
    ? 'I would like to discuss a research collaboration opportunity with you.'
    : 'We are reaching out regarding an AI Engineering opportunity that matches your background.')
}

---
Sender: ${senderName || 'Name'}
Affiliation / Company: ${senderOrg || 'Not specified'}
Contact Info: ${senderContact || 'Not specified'}
Inquiry Type: ${activeReason}`;

    navigator.clipboard.writeText(formatted);
    setCopiedNote(true);
    setTimeout(() => setCopiedNote(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!senderName.trim()) {
      setErrorMessage('Please enter your name or title.');
      return;
    }
    if (!senderContact.trim()) {
      setErrorMessage('Please enter your email or contact info so I can reply to you.');
      return;
    }
    if (!isReachable(senderContact)) {
      setErrorMessage('Please check your contact info. Enter a full email address, a phone number or a profile link.');
      return;
    }
    if (!messageBody.trim()) {
      setErrorMessage('Please write a brief message or describe your inquiry.');
      return;
    }

    setStatus('submitting');

    try {
      const payload = {
        name: senderName.trim(),
        email: senderContact.trim(),
        _subject: `[${activeCategory}] ${activeReason} — ${senderName.trim()}${
          senderOrg.trim() ? ` (${senderOrg.trim()})` : ''
        }`,
        organization: senderOrg.trim() || 'Not specified',
        inquiry_track: activeCategory,
        inquiry_reason: activeReason,
        message: messageBody.trim(),
        _template: 'table',
        _captcha: 'false',
      };

      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
        // Reset form fields
        setSenderName('');
        setSenderOrg('');
        setSenderContact('');
        setMessageBody('');
        setCustomReason('');
      } else {
        setStatus('error');
        setErrorMessage(
          data.message || 'Could not send directly at this moment. You can copy the note or use the direct mail link below.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending message directly. Please copy the note or use the direct mail link below.'
      );
    }
  };

  const currentReasons = mode === 'research' ? RESEARCH_REASONS : HIRING_REASONS;
  const track = TRACKS[mode];

  const profiles: { name: string; href: string; icon: LucideIcon }[] = [
    { name: 'LinkedIn', href: profileData.socials.linkedin, icon: Linkedin },
    { name: 'GitHub', href: profileData.socials.github, icon: Github },
    { name: 'Google Scholar', href: profileData.socials.scholar, icon: GraduationCap },
    { name: 'ORCID', href: profileData.socials.orcid, icon: Fingerprint },
    { name: 'View my CV (PDF)', href: profileData.cvUrl, icon: FileText },
  ];

  return (
    <div className="px-2 pb-16 pt-3 sm:px-4">
      <div className="mx-auto grid max-w-[82.5rem] overflow-clip rounded-3xl bg-white shadow-card lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        {/* Who you are writing to, and every direct way to reach me */}
        <aside className="on-deep bg-deep text-deep-text">
          <div className="px-6 py-10 sm:px-10 sm:py-14 lg:sticky lg:top-14">
            <p className="font-semibold text-accent-soft">Direct Dispatch</p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-white"
              style={{ fontSize: 'clamp(2.25rem, 3.4vw, 3rem)', lineHeight: 1.02 }}
            >
              Contact Hub &amp; Collaborations
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg">
              Send a direct message to propose research collaborations, discuss paper co-authorship on Medical
              Imaging/EEG, or hire for AI Engineering roles.
            </p>

            <h2 className="mt-12 text-[0.9375rem] font-semibold text-accent-soft">Alternative Direct Channels</h2>
            <dl className="mt-2 divide-y divide-deep-line">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
                <div className="min-w-0">
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center gap-3 break-all text-lg font-semibold text-white underline-offset-4 hover:underline"
                    >
                      <Mail className="h-5 w-5 shrink-0 text-accent-soft" aria-hidden="true" /> {email}
                    </a>
                  </dd>
                </div>
                <CopyButton copied={copiedEmail} onClick={copyEmail} label="Copy email address" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
                <div>
                  <dt className="sr-only">Phone and WhatsApp</dt>
                  <dd>
                    <a
                      href={`tel:${phoneFormatted.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-3 text-lg font-semibold text-white underline-offset-4 hover:underline"
                    >
                      <Phone className="h-5 w-5 shrink-0 text-accent-soft" aria-hidden="true" /> {phoneFormatted}
                    </a>
                  </dd>
                </div>
                <div className="flex gap-2">
                  <a
                    href={whatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-4 text-[0.9375rem] font-semibold text-ink-primary transition-colors hover:bg-accent-soft"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat
                  </a>
                  <CopyButton copied={copiedPhone} onClick={copyPhone} label="Copy phone number" />
                </div>
              </div>
            </dl>

            <ul className="mt-5 grid grid-cols-2 gap-2 [&>li:last-child:nth-child(odd)]:col-span-2">
              {profiles.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full min-h-[3.25rem] items-center gap-2.5 rounded-2xl bg-deep-raised px-4 py-2 text-[0.9375rem] font-semibold leading-tight text-white transition-colors hover:bg-white hover:text-ink-primary"
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 text-accent-soft group-hover:text-accent-primary" aria-hidden="true" />
                    {name}
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* The message form */}
        <section ref={panelRef} className="scroll-mt-28 px-5 py-9 sm:px-10 sm:py-14" aria-label="Send a message">
          {status === 'success' ? (
            <div role="status" className="flex h-full flex-col items-center justify-center py-10 text-center">
              <PixelSprite action="hop" frameMs={120} className="-translate-x-5" />
              <h2 className="title-lg mt-4">Message Sent Directly to Obaidul!</h2>
              <p className="mt-3 max-w-[46ch] text-lg text-ink-muted">
                Your inquiry has been delivered directly to my inbox ({email}). I will review it and get back to you
                shortly.
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="btn btn-primary mt-7">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <fieldset>
                <legend className="mb-3 text-[0.9375rem] font-semibold">Select Purpose of Contact</legend>
                <div className="grid gap-1 rounded-2xl border-[1.5px] border-surface-border bg-canvas p-1 sm:grid-cols-2">
                  {(Object.keys(TRACKS) as InquiryMode[]).map((id) => {
                    const Icon = TRACKS[id].icon;
                    const active = mode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleModeSwitch(id)}
                        className={`flex min-h-[3.25rem] items-center justify-center gap-2 rounded-[1.25rem] px-2 text-[0.9375rem] font-semibold leading-tight transition sm:text-sm xl:text-base ${
                          active ? 'bg-ink-primary text-white' : 'text-ink-muted hover:text-ink-primary'
                        }`}
                      >
                        <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-accent-soft' : ''}`} aria-hidden="true" />
                        {TRACKS[id].question}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink-primary">
                    {track.track}: {track.title}.
                  </span>{' '}
                  {track.text}
                </p>
              </fieldset>

              <fieldset>
                <legend className="mb-3 flex w-full flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-[0.9375rem] font-semibold">Reason for Contacting</span>
                  <span className="text-sm text-ink-subtle">Click a tag to select</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {currentReasons.map((reason) => {
                    const active = selectedReason === reason.label && !customReason.trim();
                    return (
                      <button
                        key={reason.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedReason(reason.label);
                          setCustomReason('');
                        }}
                        className={`min-h-[2.625rem] rounded-full border-[1.5px] px-4 text-[0.9375rem] font-medium transition-colors ${
                          active
                            ? 'border-accent-primary bg-accent-primary text-white'
                            : 'border-surface-border hover:border-ink-primary'
                        }`}
                      >
                        {reason.label}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  aria-label="Custom reason"
                  placeholder="Or type custom reason (e.g. Workshop keynote, Dataset query...)"
                  value={customReason}
                  onChange={(e) => setCustomReason(e.target.value)}
                  className={`${field} mt-3`}
                />
              </fieldset>

              <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name" required>
                    Your Name / Title
                  </Label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={mode === 'research' ? 'e.g. Dr. Alex Vance / Postdoc' : 'e.g. Sarah Miller / Tech Lead'}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className={field}
                  />
                </div>
                <div>
                  <Label htmlFor="contact-organization">
                    {mode === 'research' ? 'University / Research Lab' : 'Company / Organization'}
                  </Label>
                  <input
                    id="contact-organization"
                    type="text"
                    autoComplete="organization"
                    placeholder={mode === 'research' ? 'e.g. Stanford Medical AI Lab' : 'e.g. HealthTech AI / Recruiter'}
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="contact-reply" required>
                    Your Email or Preferred Contact Info
                  </Label>
                  <input
                    id="contact-reply"
                    type="text"
                    required
                    autoComplete="email"
                    placeholder="e.g. yourname@domain.com or LinkedIn URL"
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="contact-message" required>
                    Message &amp; Collaboration Details
                  </Label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder={
                      mode === 'research'
                        ? 'Briefly describe your dataset, research question, target conference/journal, or paper idea...'
                        : 'Tell me about the role, technical scope (Computer Vision / Full-Stack / LLM), location, and timeline...'
                    }
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    className={`${field} resize-y`}
                  />
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="flex items-start gap-2.5 rounded-xl bg-accent-softLight px-4 py-3 font-medium">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" aria-hidden="true" />
                  {errorMessage}
                </p>
              )}

              <div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn btn-primary w-full !min-h-[3.5rem] text-lg disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending Directly...
                    </>
                  ) : (
                    <>
                      Send Message Directly <Send className="h-5 w-5" aria-hidden="true" />
                    </>
                  )}
                </button>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-7">
                  <button type="button" onClick={copyStructuredNote} className="link inline-flex min-h-[2.75rem] items-center gap-1.5">
                    {copiedNote ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                    <span aria-live="polite">{copiedNote ? 'Note Copied!' : 'Copy Note'}</span>
                  </button>
                  <a href={fullMailtoLink} className="link inline-flex min-h-[2.75rem] items-center">
                    Open in mail app instead →
                  </a>
                </div>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
