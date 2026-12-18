import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import type { PageId } from '../types';

export const AboutPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({
  onNavigate,
}) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 space-y-10">
    <div className="space-y-3 border-b border-white/[0.08] pb-6">
      <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
        About LOVIA Talk &amp; DESIRE SPACE
      </h1>
      <p className="text-base text-[#A19EB3] leading-relaxed">
        An intimate, judgment-free sanctuary designed for consenting adults to express inner thoughts, explore relationship psychology, and feel genuinely heard.
      </p>
    </div>

    <div className="space-y-8 text-sm sm:text-base text-[#D5D0E6] leading-relaxed">
      <section className="space-y-3">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
          01. Why We Built DESIRE SPACE
        </h2>
        <p>
          Most social networks reward loud performance and strip away nuance. Real human feelings—quiet attraction, relationship uncertainty, unspoken personal wishes, and emotional longing—rarely have a calm, respectful room where adults can speak honestly without risking their real-world privacy.
        </p>
        <p>
          LOVIA Talk brings together anonymous community storytelling and Aria, our clearly identified AI Companion, so you can reflect privately or share with others who understand.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
          02. Privacy &amp; Non-Explicit Craft
        </h2>
        <p>
          Every story is published under a chosen pen name or as &ldquo;Anonymous.&rdquo; Email credentials used for account sign-in are strictly isolated and never appear on stories or public profiles. We enforce a 18+ consenting-adult, non-explicit standard so emotional depth and tasteful expression always take center stage.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
          03. Transparent AI Companionship
        </h2>
        <p>
          Aria is always clearly labeled as an AI conversational companion, never masquerading as a human listener. Conversations are stateless on our AI service to respect your personal boundary.
        </p>
      </section>
    </div>

    <div className="pt-2 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => onNavigate('explore')}
        className="min-h-[46px] px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
      >
        Explore Stories
      </button>
      <button
        type="button"
        onClick={() => onNavigate('companion')}
        className="min-h-[46px] px-6 py-2.5 rounded-xl border border-purple-400/30 text-purple-100 hover:bg-white/5 text-sm font-medium transition-colors"
      >
        Talk with Aria
      </button>
    </div>
  </div>
);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send message.');
      }
      setReferenceId(data.referenceId);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 space-y-8">
      <div className="space-y-2 border-b border-white/[0.08] pb-6">
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-[#A19EB3]">
          Reach the LOVIA Talk team for content moderation reports, privacy requests, or general feedback.
        </p>
      </div>

      {referenceId ? (
        <div className="rounded-3xl bg-[#110F18] border border-purple-400/30 p-8 text-center space-y-4">
          <CheckCircle2 className="w-11 h-11 text-purple-400 mx-auto" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Message Received
          </h2>
          <p className="text-sm text-[#B7B3C7]">
            Your inquiry has been logged under reference{' '}
            <span className="font-mono text-purple-200">{referenceId}</span>.
          </p>
          <button
            type="button"
            onClick={() => setReferenceId('')}
            className="min-h-[44px] px-5 py-2 rounded-xl border border-white/15 text-sm font-medium text-white hover:bg-white/5"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-950/50 border border-red-400/30 px-4 py-3 text-sm text-red-200"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-sm font-medium text-purple-100">
                Name or Pen Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-sm font-medium text-purple-100">
                Reply Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[46px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-topic" className="block text-sm font-medium text-purple-100">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full min-h-[46px] px-4 rounded-xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Content Moderation">Content Moderation &amp; Safety</option>
              <option value="Privacy Request">Privacy &amp; Data Request</option>
              <option value="Technical Support">Technical Support</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-purple-100">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              minLength={10}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can we assist you?"
              className="w-full p-4 rounded-2xl bg-[#110F18] border border-white/10 focus:border-purple-400/60 focus:outline-none text-sm text-white placeholder:text-[#7D7991]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
          </button>
        </form>
      )}
    </div>
  );
};

export const PrivacyPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 space-y-8">
    <div className="space-y-2 border-b border-white/[0.08] pb-6">
      <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
        Privacy Policy
      </h1>
      <p className="text-sm text-[#A19EB3]">Effective 2026 · LOVIA Talk &amp; DESIRE SPACE</p>
    </div>

    <div className="space-y-6 text-sm sm:text-base text-[#D5D0E6] leading-relaxed">
      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-white">
          1. Separation of Private Identity and Public Pen Names
        </h2>
        <p>
          When you sign in via Google Authentication, your account email is stored in an isolated private record accessible strictly to your authenticated session. Your email and real name are never attached to public stories, likes, or bookmarks.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-white">
          2. Ephemeral AI Companion Conversations
        </h2>
        <p>
          Messages sent to Aria, the LOVIA Talk AI Companion, are processed per request with stateless server-side retention disabled (`store: false`) and are not published to community feeds.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-white">
          3. Your Control Over Published Stories
        </h2>
        <p>
          You can delete any story you have authored directly from your User Profile at any time, removing it from the community database immediately.
        </p>
      </section>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-24 space-y-8">
    <div className="space-y-2 border-b border-white/[0.08] pb-6">
      <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
        Terms and Conditions
      </h1>
      <p className="text-sm text-[#A19EB3]">Updated 2026 · 18+ Community Standards</p>
    </div>

    <div className="space-y-6 text-sm sm:text-base text-[#D5D0E6] leading-relaxed">
      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-white">
          1. Strict 18+ Adult Eligibility
        </h2>
        <p>
          LOVIA Talk is intended exclusively for adults aged 18 years or older. Any content involving minors or individuals under 18 is strictly prohibited and subject to immediate removal.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-white">
          2. Non-Explicit, Consenting Expression
        </h2>
        <p>
          While DESIRE SPACE welcomes candid thoughts, attraction, romance, and personal fantasies, all submissions must remain tasteful and non-explicit. Graphic pornography, non-consensual themes, harassment, or doxxing are prohibited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold text-white">
          3. AI Companion Disclaimer
        </h2>
        <p>
          Aria is an AI conversational companion designed for creative and reflective dialogue. Aria does not provide licensed medical, psychological, or legal advice.
        </p>
      </section>
    </div>
  </div>
);
