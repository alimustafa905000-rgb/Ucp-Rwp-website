import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { contactsService } from '../../admin/services';
import { useReveal } from '../../hooks/useScrollEffects';
import styles from './Contact.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s-]{7,20}$/;

export default function Contact() {
  useDocumentTitle('Contact Us');
  useReveal();
  const formRef = useRef(null);
  const [charCount, setCharCount] = useState(0);
  const [errors, setErrors] = useState({});

  function handleMessageInput(e) {
    let value = e.target.value;
    if (value.length > 500) {
      value = value.slice(0, 500);
      e.target.value = value;
    }
    setCharCount(value.length);
  }

  function clearError(field) {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  function validate({ name, email, phone, message }) {
    const found = {};
    if (name.length < 2) found.name = 'Please enter your full name.';
    if (!EMAIL_PATTERN.test(email)) found.email = 'Please enter a valid email address.';
    if (phone && !PHONE_PATTERN.test(phone)) found.phone = 'Use digits, spaces, + or - only (7–15 digits).';
    if (message.length < 10) found.message = 'Please write at least 10 characters.';
    return found;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const form = formRef.current;
    const values = {
      name: form.elements['name'].value.trim(),
      email: form.elements['email'].value.trim(),
      phone: form.elements['phone'].value.trim(),
      message: form.elements['message'].value.trim(),
    };

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error('Please fix the highlighted fields.');
      const firstInvalid = Object.keys(found)[0];
      form.elements[firstInvalid]?.focus();
      return;
    }

    // Keep a copy in the admin inbox so staff can follow up later
    try {
      contactsService.create({
        name: values.name,
        email: values.email,
        phone: values.phone,
        city: form.elements['city'].value.trim(),
        interest: form.elements['interest'].value,
        message: values.message,
        status: 'unread',
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('Could not save the message to the inbox:', err);
    }

    const subject = form.elements['subject'].value;
    const body =
      `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone}\n` +
      `City: ${form.elements['city'].value}\nInterest: ${form.elements['interest'].value}\nMessage:\n${values.message}`;

    window.location.href = `mailto:Principal.rawalpindi@ucp.edu.pk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success('Message saved. Your email app will open with a pre-filled message to review and send.');
    form.reset();
    setCharCount(0);
  }

  return (
    <div className={styles['page-wrapper']}>
      <section className={styles.hero}>
  
        <div className={styles['hero-inner']}>
          <div className={styles.eyebrow}>
            <span className={styles.icon}>✉️</span> GET IN TOUCH
          </div>
          <h1>Contact Us</h1>
          <p>Get in touch with UCP Rawalpindi for admissions, program details, and all academic inquiries.</p>
        </div>
      </section>

      <div className={styles['contact-body']}>
        <div className={styles['contact-inner']}>
          <div className={`${styles['form-card']} reveal reveal-up`}>
            <h2>Send Us a Message</h2>
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className={styles['form-row']}>
                <div className={styles['form-group']}>
                  <label>Full Name <span>*</span></label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    onChange={() => clearError('name')}
                  />
                  {errors.name && <p id="err-name" className={styles['field-error']}>{errors.name}</p>}
                </div>
                <div className={styles['form-group']}>
                  <label>Email <span>*</span></label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    onChange={() => clearError('email')}
                  />
                  {errors.email && <p id="err-email" className={styles['field-error']}>{errors.email}</p>}
                </div>
              </div>
              <div className={styles['form-row']}>
                <div className={styles['form-group']}>
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+92 300 0000000"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    onChange={() => clearError('phone')}
                  />
                  {errors.phone && <p id="err-phone" className={styles['field-error']}>{errors.phone}</p>}
                </div>
                <div className={styles['form-group']}>
                  <label>City</label>
                  <input type="text" name="city" placeholder="Your city" />
                </div>
              </div>
              <div className={styles['form-row']}>
                <div className={`${styles['form-group']} ${styles.full}`}>
                  <label>Academic Interest</label>
                  <select name="interest" defaultValue="">
                    <option value="" disabled>Select a program area</option>
                    <option>Computer Science</option>
                    <option>Business Administration</option>
                    <option>Engineering</option>
                    <option>Social Sciences</option>
                    <option>Arts &amp; Design</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className={styles['form-row']}>
                <div className={`${styles['form-group']} ${styles.full}`}>
                  <label>Message <span>*</span></label>
                  <textarea
                    name="message"
                    placeholder="Tell us how we can help..."
                    onInput={(e) => {
                      handleMessageInput(e);
                      clearError('message');
                    }}
                    required
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                  ></textarea>
                  {errors.message && <p id="err-message" className={styles['field-error']}>{errors.message}</p>}
                  <div className={styles['char-note']}><span>{charCount}</span> / 500 characters</div>
                </div>
              </div>
              <input type="hidden" name="subject" value="New Contact Form Submission from UCP Website" readOnly />
              <button type="submit" className={styles['btn-send']}>Send Message ✉️</button>
            </form>
          </div>

          <div className={styles['info-stack']}>
            <div className={`${styles['info-card']} reveal reveal-right`} style={{ transitionDelay: '0.1s' }}>
              <div className={`${styles['info-icon']} ${styles['icon-blue-bg']}`}>📍</div>
              <h3>University Address</h3>
              <p>D-464 6th road Rawalpindi, Pakistan, <br />46000</p>
            </div>
            <div className={`${styles['info-card']} reveal reveal-right`} style={{ transitionDelay: '0.2s' }}>
              <div className={`${styles['info-icon']} ${styles['icon-red-bg']}`}>📞</div>
              <h3>Phone &amp; Email</h3>
              <p>(051) 4421672<br />Principal.rawalpindi@ucp.edu.pk</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
