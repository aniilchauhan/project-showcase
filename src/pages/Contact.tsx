import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Send, CheckCircle2, Loader2 } from 'lucide-react';

const EMPTY_FORM = { name: '', email: '', interest: 'Mobile app', message: '' };

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [botField, setBotField] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setError(false);
    try {
      // Handled by Netlify Forms. The matching static form is in index.html.
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', 'bot-field': botField, ...formData }).toString(),
      });
      if (!res.ok) throw new Error(`Form responded with ${res.status}`);
      setSubmitted(true);
      setFormData(EMPTY_FORM);
    } catch (err) {
      console.error('Failed to send message:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-40 pb-20 container mx-auto px-4 flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[3rem] p-10 text-center shadow-2xl shadow-slate-200 dark:shadow-none border border-slate-100 flex flex-col items-center gap-6 dark:bg-slate-900 dark:border-slate-800"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 leading-tight dark:text-white">Message sent</h2>
          <p className="text-slate-500 leading-relaxed dark:text-slate-400">
            Thank you for reaching out. I’ll reply by email.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 px-8 py-4 bg-primary-600 text-white rounded-2xl font-bold"
          >
            Send Another Message
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 container mx-auto px-4 md:px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-20">
        {/* Info Column */}
        <div className="flex-1 flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl font-bold tracking-tight">Let’s talk</h1>
            <p className="text-slate-500 text-lg leading-relaxed max-w-md dark:text-slate-400">
              Have a project, a job or a question? Send me a message.
            </p>
          </div>

          <a
            href="https://github.com/aniilchauhan"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit flex items-center gap-3 font-semibold text-slate-600 hover:text-primary-600 dark:text-slate-300"
          >
            <Github className="w-5 h-5" /> github.com/aniilchauhan
          </a>
        </div>

        {/* Form Column */}
        <div className="flex-[1.2]">
          <form onSubmit={handleSubmit} className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200 dark:shadow-none border border-slate-100 flex flex-col gap-6 dark:bg-slate-900 dark:border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1 dark:text-slate-200">Full Name</label>
                <input
                  required
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all dark:bg-slate-800 dark:border-slate-700"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1 dark:text-slate-200">Email Address</label>
                <input
                  required
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all dark:bg-slate-800 dark:border-slate-700"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="interest" className="text-sm font-bold text-slate-700 ml-1 dark:text-slate-200">Topic</label>
              <select 
                id="interest"
                  value={formData.interest}
                onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none cursor-pointer dark:bg-slate-800 dark:border-slate-700"
              >
                <option>Mobile app</option>
                <option>Web app</option>
                <option>AI tool</option>
                <option>Job opportunity</option>
                <option>Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-bold text-slate-700 ml-1 dark:text-slate-200">Message</label>
              <textarea
                required
                rows={5}
                id="message"
                  value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="What would you like to talk about?"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none dark:bg-slate-800 dark:border-slate-700"
              />
            </div>

            <input
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={botField}
              onChange={(e) => setBotField(e.target.value)}
            />
            {error && (
              <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                Your message was not sent. Please try again.
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full py-5 bg-primary-600 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary-700 shadow-xl shadow-primary-200 active:scale-[0.99] transition-all disabled:opacity-70 dark:shadow-none"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Send message <Send className="w-5 h-5" /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
