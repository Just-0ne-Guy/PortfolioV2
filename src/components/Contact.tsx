"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import emailjs from "@emailjs/browser";
import "./contact.css";

const EMAIL = "Cmaffei2402@gmail.com";
const LINKS = [
  {
    label: "GitHub",
    detail: "Explore my code",
    href: "https://github.com/Just-0ne-Guy",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    detail: "Connect with me",
    href: "https://www.linkedin.com/in/chris-maffei-a584b9289/",
    Icon: FaLinkedinIn,
  },
];
const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const configured = Boolean(service && template && publicKey);

export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const sending = useRef(false);
  const lastSent = useRef(0);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>("[data-contact-reveal]")
          .forEach((element) => {
            gsap.from(element, {
              y: 30,
              opacity: 0,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
            });
          });
      }, section);
      return () => ctx.revert();
    });
    return () => {
      media.revert();
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  function spotlight(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--contact-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--contact-y",
      `${event.clientY - bounds.top}px`,
    );
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setCopyError(false);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError(true);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sending.current) return;
    if (!service || !template || !publicKey) {
      setStatus("error");
      setFeedback(
        "The contact form is not configured yet. Please use the email link instead.",
      );
      return;
    }
    if (Date.now() - lastSent.current < 15000) {
      setStatus("error");
      setFeedback("Please wait a few seconds before sending another message.");
      return;
    }
    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) {
      setStatus("error");
      setFeedback("Unable to submit. Please contact me directly by email.");
      return;
    }
    if (!String(data.get("user_name") || "").trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please enter your name and a message.");
      return;
    }
    sending.current = true;
    setStatus("sending");
    setFeedback("Sending your message…");
    try {
      await emailjs.sendForm(service, template, form, { publicKey });
      lastSent.current = Date.now();
      form.reset();
      setMessage("");
      setStatus("success");
      setFeedback("Message sent! Thanks for reaching out.");
    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus("error");
      setFeedback(
        "Your message could not be sent. Please try again or email me directly.",
      );
    }
  }

  return (
    <section
      ref={section}
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-grid-bg" aria-hidden="true" />
      <div className="contact-shell">
        <header className="contact-heading" data-contact-reveal>
          <span className="contact-kicker">
            <i /> 03 / GET IN TOUCH
          </span>
          <h2 id="contact-title">
            Let&apos;s build
            <br />
            something <span>great.</span>
          </h2>
          <p>
            Have a project, an opportunity, or just want to say hello? I&apos;d
            love to hear from you.
          </p>
        </header>
        <div className="contact-layout">
          <div className="contact-side">
            <div
              className="contact-card contact-direct"
              onPointerMove={spotlight}
              data-contact-reveal
            >
              <div className="contact-card-top">
                <span>
                  <Mail size={16} /> DIRECT CHANNEL
                </span>
                <span>01 / EMAIL</span>
              </div>
              <p>Drop me a line.</p>
              <a className="contact-email" href={`mailto:${EMAIL}`}>
                {EMAIL}
                <ArrowUpRight size={17} />
              </a>
              <button
                className="contact-copy"
                type="button"
                onClick={copyEmail}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}{" "}
                {copied ? "Copied!" : "Copy email"}
              </button>
              <span className="contact-copy-feedback" aria-live="polite">
                {copyError
                  ? "Copy unavailable — select the email address instead."
                  : copied
                    ? "Email copied to clipboard."
                    : ""}
              </span>
            </div>
            <div className="contact-socials" data-contact-reveal>
              {LINKS.map(({ label, detail, href, Icon }) => (
                <a
                  key={label}
                  className="contact-card contact-social"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  onPointerMove={spotlight}
                >
                  <span className="contact-social-icon">
                    <Icon size={21} />
                  </span>
                  <span>
                    <strong>{label}</strong>
                    <small>{detail}</small>
                  </span>
                  <ArrowUpRight size={19} />
                </a>
              ))}
            </div>
            <div className="contact-availability" data-contact-reveal>
              <span className="contact-radar" aria-hidden="true">
                <i />
                <i />
                <i />
                <b />
              </span>
              <div>
                <strong>Available for opportunities.</strong>
                <p>Atlanta, GA · Open to remote roles</p>
              </div>
            </div>
          </div>
          <div
            className="contact-card contact-form-card"
            data-contact-reveal
            onPointerMove={spotlight}
          >
            <div className="contact-card-top">
              <span>
                <Send size={16} /> SEND A MESSAGE
              </span>
              <span>02 / FORM</span>
            </div>
            <h3>
              Tell me what you have in mind<span>.</span>
            </h3>
            <form
              onSubmit={submit}
              className="contact-form"
              aria-busy={status === "sending"}
            >
              <div className="contact-field-row">
                <label>
                  <span>Your name</span>
                  <input
                    name="user_name"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    required
                    maxLength={100}
                  />
                </label>
                <label>
                  <span>Email address</span>
                  <input
                    name="user_email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@example.com"
                    required
                    maxLength={254}
                  />
                </label>
              </div>
              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="I'd love to talk about…"
                  required
                  maxLength={2000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>
              <div className="contact-trap" aria-hidden="true">
                <label>
                  Leave this blank
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <div className="contact-counter">{message.length} / 2000</div>
              <button
                className="contact-submit"
                type="submit"
                disabled={status === "sending" || !configured}
              >
                {status === "sending" ? (
                  <>
                    Sending{" "}
                    <LoaderCircle className="contact-spinner" size={19} />
                  </>
                ) : (
                  <>
                    Send message <ArrowUpRight size={19} />
                  </>
                )}
              </button>
              {!configured && (
                <p className="contact-config">
                  The form is currently unavailable.{" "}
                  <a href={`mailto:${EMAIL}`}>Email me directly.</a>
                </p>
              )}
              <div
                className={`contact-feedback contact-feedback--${status}`}
                role="status"
                aria-live="polite"
              >
                {status === "success" && <Check size={17} />}{" "}
                {status === "error" && <AlertCircle size={17} />} {feedback}
              </div>
            </form>
          </div>
        </div>
        <div className="contact-end">
          <span>END / 03</span>
          <span>GOOD THINGS START WITH A CONVERSATION.</span>
        </div>
      </div>
    </section>
  );
}
