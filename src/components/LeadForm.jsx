import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react';
import { PROJECT_ID } from '../config/site';

const INDUSTRIES = [
  'Industrial Manufacturing',
  'Engineering Products',
  'Precision Components',
  'Automation',
  'EPC (Engineering, Procurement, Construction)',
  'Other',
];

const HEAR_ABOUT_OPTIONS = [
  'LinkedIn',
  'Google Search',
  'Referral from a colleague',
  'Industry event or conference',
  'Email outreach',
  'WhatsApp',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  company: '',
  industry: '',
  phone: '',
  email: '',
  message: '',
  hearAbout: '',
};

const INITIAL_ERRORS = {
  name: '',
  company: '',
  industry: '',
  phone: '',
  email: '',
  message: '',
  hearAbout: '',
};

function validate(fields) {
  const errors = { ...INITIAL_ERRORS };
  let valid = true;

  if (!fields.name.trim()) {
    errors.name = 'Full name is required.';
    valid = false;
  }

  if (!fields.company.trim()) {
    errors.company = 'Company name is required.';
    valid = false;
  }

  if (!fields.industry) {
    errors.industry = 'Please select your industry.';
    valid = false;
  }

  if (!fields.phone.trim()) {
    errors.phone = 'Phone number is required.';
    valid = false;
  } else if (!/^\+?[\d\s\-().]{7,20}$/.test(fields.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
    valid = false;
  }

  if (!fields.email.trim()) {
    errors.email = 'Email address is required.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.';
    valid = false;
  }

  if (!fields.message.trim()) {
    errors.message = 'Please describe your challenge or what you need help with.';
    valid = false;
  } else if (fields.message.trim().length < 20) {
    errors.message = 'Please provide a bit more detail (at least 20 characters).';
    valid = false;
  }

  if (!fields.hearAbout) {
    errors.hearAbout = 'Please let us know how you found us.';
    valid = false;
  }

  return { errors, valid };
}

export default function LeadForm({ prefillMessage = '', compact = false }) {
  const [form, setForm] = useState({ ...INITIAL_FORM, message: prefillMessage });
  const [errors, setErrors] = useState({ ...INITIAL_ERRORS });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const { errors: newErrors } = validate({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const { errors: newErrors } = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const allTouched = Object.keys(INITIAL_FORM).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);

    const { errors: newErrors, valid } = validate(form);
    setErrors(newErrors);
    if (!valid) return;

    setStatus('submitting');
    setServerError('');

    try {
      const res = await fetch('https://studio.forgegrowth.agency/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: PROJECT_ID,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          message: `Industry: ${form.industry}\n\nChallenge: ${form.message.trim()}\n\nHow they heard about us: ${form.hearAbout}`,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setServerError('Something went wrong. Please try again or contact us directly.');
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center text-center py-16 px-6"
      >
        <div className="w-16 h-16 rounded-full bg-[#cd3e2d]/10 border border-[#cd3e2d]/30 flex items-center justify-center mb-6">
          <CheckCircle className="w-8 h-8 text-[#cd3e2d]" />
        </div>
        <h3 className="font-display font-semibold text-2xl text-white mb-3 tracking-tight">
          Message Received
        </h3>
        <p className="text-white/60 max-w-[42ch] leading-relaxed text-base">
          Thank you for reaching out. One of our team members will be in touch shortly to understand your situation and explore next steps.
        </p>
      </motion.div>
    );
  }

  const inputBase =
    'w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm leading-relaxed outline-none transition-all duration-200 font-body focus:bg-white/[0.06]';
  const inputNormal = 'border-white/10 focus:border-[#cd3e2d]/60 focus:ring-1 focus:ring-[#cd3e2d]/30';
  const inputError = 'border-red-400/60 focus:border-red-400 focus:ring-1 focus:ring-red-400/20';

  function fieldClass(name) {
    return `${inputBase} ${errors[name] && touched[name] ? inputError : inputNormal}`;
  }

  function ErrorMsg({ name }) {
    if (!errors[name] || !touched[name]) return null;
    return (
      <AnimatePresence>
        <motion.p
          key={name + '-error'}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-1.5 text-xs text-red-400 flex items-center gap-1"
        >
          <AlertCircle className="w-3 h-3 flex-shrink-0" />
          {errors[name]}
        </motion.p>
      </AnimatePresence>
    );
  }

  const labelClass = 'block text-xs font-medium uppercase tracking-[0.12em] text-white/50 mb-1.5 font-body';

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {/* Full Name */}
        <div>
          <label htmlFor="lf-name" className={labelClass}>Full Name</label>
          <input
            id="lf-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Rajesh Kumar"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('name')}
          />
          <ErrorMsg name="name" />
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="lf-company" className={labelClass}>Company Name</label>
          <input
            id="lf-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your Company Pvt. Ltd."
            value={form.company}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('company')}
          />
          <ErrorMsg name="company" />
        </div>

        {/* Industry */}
        <div>
          <label htmlFor="lf-industry" className={labelClass}>Industry</label>
          <div className="relative">
            <select
              id="lf-industry"
              name="industry"
              value={form.industry}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`${fieldClass('industry')} appearance-none pr-10 cursor-pointer`}
              style={{ backgroundImage: 'none' }}
            >
              <option value="" disabled>Select your industry</option>
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind} className="bg-[#0f0f0f] text-white">
                  {ind}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>
          <ErrorMsg name="industry" />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="lf-phone" className={labelClass}>Phone Number</label>
          <input
            id="lf-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98000 00000"
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('phone')}
          />
          <ErrorMsg name="phone" />
        </div>

        {/* Email */}
        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="lf-email" className={labelClass}>Email Address</label>
          <input
            id="lf-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={fieldClass('email')}
          />
          <ErrorMsg name="email" />
        </div>

        {/* Message */}
        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="lf-message" className={labelClass}>Your Challenge</label>
          <textarea
            id="lf-message"
            name="message"
            rows={compact ? 4 : 5}
            placeholder="Describe your current sales challenge, what you are trying to achieve, or where your pipeline is breaking down. The more specific, the better."
            value={form.message}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`${fieldClass('message')} resize-none`}
          />
          <ErrorMsg name="message" />
        </div>

        {/* How did you hear about us */}
        <div className={compact ? '' : 'sm:col-span-2'}>
          <label htmlFor="lf-hear" className={labelClass}>How Did You Hear About Us?</label>
          <div className="relative">
            <select
              id="lf-hear"
              name="hearAbout"
              value={form.hearAbout}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`${fieldClass('hearAbout')} appearance-none pr-10 cursor-pointer`}
              style={{ backgroundImage: 'none' }}
            >
              <option value="" disabled>Select an option</option>
              {HEAR_ABOUT_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0f0f0f] text-white">
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
          </div>
          <ErrorMsg name="hearAbout" />
        </div>
      </div>

      {/* Server error */}
      <AnimatePresence>
        {status === 'error' && serverError && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3"
          >
            <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-300 leading-snug">{serverError}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <div className="mt-7">
        <motion.button
          type="submit"
          disabled={status === 'submitting'}
          whileHover={{ scale: status === 'submitting' ? 1 : 1.015 }}
          whileTap={{ scale: status === 'submitting' ? 1 : 0.985 }}
          transition={{ duration: 0.18 }}
          className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#cd3e2d] px-6 py-3.5 text-sm font-semibold text-white tracking-wide uppercase font-body transition-all duration-200 hover:bg-[#b8351f] focus:outline-none focus:ring-2 focus:ring-[#cd3e2d]/50 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? (
            <>
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Start the Conversation
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
}