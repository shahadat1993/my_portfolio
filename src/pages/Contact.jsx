import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiMapPin } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import ContactIllustration from '../components/ContactIllustration';
import Button from '../components/Button';
import { profile } from '../data/mockData';

const SERVICES = ['Web App (Laravel)', 'Mobile App (React Native)', 'E-commerce', 'API Integration', 'Other'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: SERVICES[0], message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: POST to Laravel /api/v1/contact once the public API phase is built
    setSent(true);
  };

  return (
    <div className="container-px mx-auto max-w-6xl py-16">
      <SectionHeading eyebrow="Contact" title="Let's build something together" subtitle="Have a project, an idea, or just a question? Send it over." align="center" />

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <ContactIllustration />
          <div className="space-y-5 mt-8 max-w-sm mx-auto">
            <div className="flex items-center gap-3">
              <FiMail className="accent-text" />
              <div>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Email</p>
                <p className="font-medium">{profile.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FiMapPin className="accent-text" />
              <div>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Location</p>
                <p className="font-medium">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="surface rounded-2xl p-6 md:p-8 space-y-4"
        >
          {sent ? (
            <div className="py-10 text-center">
              <h3 className="font-display text-2xl font-semibold accent-text">Message sent!</h3>
              <p className="mt-2" style={{ color: 'var(--text-muted)' }}>Thanks for reaching out — I'll reply within a day or two.</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required name="name" value={form.name} onChange={handleChange} placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: 'var(--surface-2)' }} />
                <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your email"
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: 'var(--surface-2)' }} />
              </div>

              <select name="service" value={form.service} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: 'var(--surface-2)' }}>
                {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>

              <textarea required rows={5} name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..."
                className="w-full px-4 py-3 rounded-xl outline-none text-sm resize-none" style={{ background: 'var(--surface-2)' }} />

              <Button type="submit" variant="primary">Send message <FiSend /></Button>
            </>
          )}
        </motion.form>
      </div>
    </div>
  );
}
