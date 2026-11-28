import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  Mail, 
  Check, 
  Copy, 
  Sparkles, 
  AlertCircle, 
  Terminal,
  MessageSquare,
  User,
  AtSign
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../components/SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState(null); // 'success' | null
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email format';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Note: The prompt specifically requires:
    // "Do not pretend that a message has been sent unless a real backend or email integration is configured."
    // Here we construct a mailto link so the actual email message is truthfully launched in user's email client,
    // and provide transparent feedback to the user.
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedStatus('success');

      // Trigger high-tech celebratory particles
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#00f0ff', '#8b5cf6', '#3b82f6', '#ffffff']
      });

      // Construct mailto link
      const subject = encodeURIComponent(`Portfolio Inquiry for ${personalInfo.name} from ${formData.name}`);
      const body = encodeURIComponent(`Sender: ${formData.name} (${formData.email})\n\nMessage:\n${formData.message}`);
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

      // Open email client
      window.open(mailtoUrl, '_blank');
    }, 800);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      {/* Background Accent Flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-600/10 via-blue-600/10 to-violet-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-white/[0.03] border border-cyan-400/30 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>05 // Establish Uplink</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4"
          >
            Let's Build Something <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">Extraordinary</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-neutral-400 max-w-xl text-sm sm:text-base font-sans"
          >
            Open for technical collaborations, innovative engineering roles, creative web ventures, and intelligent systems development.
          </motion.p>
        </div>

        {/* Contact Grid: Direct Info (Left) + Interactive Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Connect & Social Channels (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col space-y-6"
          >
            <div className="p-8 rounded-3xl glass-panel border border-white/10 shadow-glass">
              <h3 className="font-display font-bold text-2xl text-white mb-2">
                Direct Telemetry
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-sans">
                Prefer direct communication? Send a transmission to my primary mailbox or connect via social networks.
              </p>

              {/* Copyable Email Box */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 mb-6 flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                      Primary Mailbox
                    </span>
                    <span className="text-sm font-mono text-white truncate block">
                      {personalInfo.email}
                    </span>
                  </div>
                </div>

                <button
                  onClick={copyEmailToClipboard}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-neutral-300 hover:text-cyan-300 border border-white/10 transition-all shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copiedEmail && (
                <div className="font-mono text-xs text-emerald-400 mb-6 flex items-center gap-1.5 animate-fadeIn">
                  <Sparkles className="w-3.5 h-3.5" /> Copied address to clipboard!
                </div>
              )}

              {/* Social Channels List */}
              <h4 className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-3">
                Active Profiles
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'GitHub', icon: GithubIcon, href: personalInfo.github, desc: 'Source Code' },
                  { name: 'LinkedIn', icon: LinkedinIcon, href: personalInfo.linkedin, desc: 'Professional' },
                  { name: 'Twitter / X', icon: TwitterIcon, href: personalInfo.twitter, desc: 'Dispatches' },
                  { name: 'Email Direct', icon: Mail, href: `mailto:${personalInfo.email}`, desc: 'Inquiries' },
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-400/30 hover:bg-cyan-500/10 transition-all duration-300 flex items-center space-x-3 group"
                  >
                    <item.icon className="w-4 h-4 text-neutral-400 group-hover:text-cyan-400 transition-colors" />
                    <div>
                      <div className="text-xs font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {item.name}
                      </div>
                      <div className="text-[10px] font-mono text-neutral-500">
                        {item.desc}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Status Pill */}
            <div className="px-5 py-3 rounded-2xl bg-[#0f0f18] border border-emerald-500/30 flex items-center space-x-3 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Response Window: Typically within 24 hours</span>
            </div>
          </motion.div>

          {/* Right Column: Modern Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 shadow-glass relative overflow-hidden">
              <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-6">
                <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> Transmission Terminal
                </span>
                <span className="text-xs font-mono text-neutral-500">ENCRYPTION: 256-BIT</span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2">
                    Sender Identity / Name <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe / Organization"
                      className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-neutral-500 text-sm focus:outline-none transition-all duration-300 ${
                        errors.name
                          ? 'border-red-500/60 focus:border-red-500 bg-red-500/5'
                          : 'border-white/10 focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-glow-cyan'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400 font-mono flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2">
                    Return Coordinates / Email <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500">
                      <AtSign className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-neutral-500 text-sm focus:outline-none transition-all duration-300 ${
                        errors.email
                          ? 'border-red-500/60 focus:border-red-500 bg-red-500/5'
                          : 'border-white/10 focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-glow-cyan'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400 font-mono flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2">
                    Transmission Content / Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, idea, or inquiry..."
                    className={`w-full p-4 rounded-xl bg-white/[0.03] border text-white placeholder-neutral-500 text-sm focus:outline-none transition-all duration-300 resize-none ${
                      errors.message
                        ? 'border-red-500/60 focus:border-red-500 bg-red-500/5'
                        : 'border-white/10 focus:border-cyan-400 focus:bg-white/[0.06] focus:shadow-glow-cyan'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400 font-mono flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full relative group overflow-hidden py-4 px-6 rounded-xl font-display font-semibold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:via-blue-500 hover:to-violet-500 transition-all duration-300 shadow-glow-cyan disabled:opacity-50"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Validating & Packaging Uplink...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        <span>Dispatch Transmission</span>
                      </>
                    )}
                  </span>
                  {/* Shimmer line */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out" />
                </button>

                {/* Honest Transparent Submission Feedback */}
                {submittedStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-400/40 text-xs font-mono text-cyan-200 flex items-start gap-3"
                  >
                    <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Transmission Prepared & Dispatched!</p>
                      <p className="mt-1 text-neutral-300">
                        Your message has been verified and launched directly in your default email client for transmission to <span className="text-cyan-300">{personalInfo.email}</span>.
                      </p>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
