'use client';
import Mascot from '@/components/Mascot'
import {BusinessCard} from '@/components/Showcase'

import { useState, FormEvent } from 'react';
import ColorBends from '@/components/ColorBends';

import { inquiryFields, topics, type Inquiry } from '@/lib/inquiry'

import { User, Mail, MessageSquare, Send } from 'lucide-react';

import { env } from '@/lib/env';

import { toast } from 'sonner';

export default function ContactForm({resume}:{resume:boolean}) {
  const [formData, setFormData] = useState<Inquiry>({
    name: '',
    email: '',
    organization: '', subject: resume ? 'Resume request' : topics[0],
    message: resume ? 'Hi Nikhil, could you please share your latest resume with me?' : '',
  });

  const [delivered,setDelivered]=useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDelivered(false)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDelivered(false);
    if(!env.WEB3FORMS_ACCESS_KEY){toast.error("Form unavailable. Please use the email link below.");return}
    const fields=inquiryFields(formData)
    if(!fields){toast.error('Please enter your name, email and message.');return}
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          ...fields,
        }),
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        setDelivered(true)
        toast.success('Thanks for getting in touch.');
        setFormData({ name: '', email: '', organization: '', subject: resume ? 'Resume request' : topics[0], message: '' });
      } else {
        toast.error('Submission failed. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Signal lost. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-paper selection:bg-primary/30 selection:text-brand relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <ColorBends 
          colors={['#3AD4FF', '#2E57A5', '#0f172a']} 
          speed={0.15} 
          intensity={0.8}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-paper/60 via-paper to-paper z-[1] pointer-events-none" />

      <section className="pt-24 md:pt-28 pb-12 max-w-4xl mx-auto px-6 relative z-10">
        <div className="mb-8 md:mb-10 space-y-3 text-center">
          <p className="font-inter text-brand text-xs font-black tracking-widest uppercase">Get in Touch</p>
          <h1 className="font-inter text-4xl md:text-6xl font-black text-ink leading-tight uppercase">
            {resume ? 'Request my resume' : 'Let’s connect'}
          </h1>
          <p className="font-inter text-base md:text-lg text-copy max-w-2xl mx-auto leading-relaxed font-medium">
            {resume ? 'Enter your name and email so I can reply with my resume.' : 'Get in touch about DevOps, SaaS operations, or a research collaboration.'}
          </p>
        </div>

        {/* Form Only */}
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6 bg-panel border border-line rounded-none p-8 md:p-12 backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-4">
                <label htmlFor="name" className="flex items-center gap-2 font-inter text-xs text-copy uppercase tracking-widest font-bold">
                  <User size={14} className="text-brand" />
                  Full Name
                </label>
                <input
                  type="text"
                  id="name" name="name" maxLength={70}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-line py-3 text-ink font-inter text-sm focus:outline-none focus:border-[#3AD4FF] transition-colors placeholder:text-copy"
                  placeholder="Jane Doe"
                />
              </div>
              <div className="space-y-4">
                <label htmlFor="email" className="flex items-center gap-2 font-inter text-xs text-copy uppercase tracking-widest font-bold">
                  <Mail size={14} className="text-brand" />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email" name="email" maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-line py-3 text-ink font-inter text-sm focus:outline-none focus:border-[#3AD4FF] transition-colors placeholder:text-copy"
                  placeholder="jane@example.com"
                />
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {!resume && <label className="text-sm font-semibold text-copy">Reason for contact
                <select name="subject" value={formData.subject} onChange={handleChange} className="block w-full py-3 bg-panel text-ink border-b border-line">
                  {topics.map(topic=><option key={topic}>{topic}</option>)}
                </select>
              </label>}
              <label className={resume?'text-sm font-semibold text-copy md:col-span-2':'text-sm font-semibold text-copy'}>Organization (optional)
                <input name="organization" autoComplete="organization" maxLength={70} value={formData.organization} onChange={handleChange} placeholder="Company or university" className="block w-full py-3 bg-transparent text-ink border-b border-line"/>
              </label>
            </div>
            <div className="space-y-4">
              <label htmlFor="message" className="flex items-center gap-2 font-inter text-xs text-copy uppercase tracking-widest font-bold">
                <MessageSquare size={14} className="text-brand" />
                Message
              </label>
              <textarea
                id="message" name="message" maxLength={5000}
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full bg-transparent border-b border-line py-3 text-ink font-inter text-sm focus:outline-none focus:border-[#3AD4FF] transition-colors resize-none placeholder:text-copy"
                placeholder="What would you like to discuss?"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full md:w-auto px-12 py-4 rounded-none bg-action text-label font-inter text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:-translate-y-1 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              <span>{isSubmitting ? 'Sending...' : resume ? 'Send request' : 'Send message'}</span>
              <Send size={14} className={`transition-transform duration-300 ${isSubmitting ? 'translate-x-10 opacity-0' : 'group-hover:translate-x-1'}`} />
            </button>
            {delivered&&<div className="delivery" role="status"><Mascot pose="mail"/><strong>Your request was submitted.</strong></div>}
          </form>
          <div className="max-w-xl mx-auto mt-8"><BusinessCard/></div>
        </div>
      </section>

    </main>
  );
}

