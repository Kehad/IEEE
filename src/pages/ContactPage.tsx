import { type FormEvent, useState } from "react";
import { InnerPage } from "../components/InnerPage";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <InnerPage title="Get in Touch">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-8">
          <p className="mb-6 max-w-xl text-[18px] leading-[1.7] text-[#526975] sm:text-[20px]">
            For inquiries, collaborations, or sponsorship opportunities, we’d
            love to hear from you. Tell us what you’re working on or how you’d
            like to get involved.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="border-l-4 border-[#00a0d2] bg-[#f3f7f9] px-5 py-4">
              <p className="text-xs font-extrabold uppercase tracking-[.08em] text-[#00629b]">General inquiries</p>
              <p className="mt-1 text-sm text-[#526975]">Contact IEEE OAU Student Branch</p>
            </div>
            <div className="border-l-4 border-[#002b49] bg-[#f3f7f9] px-5 py-4">
              <p className="text-xs font-extrabold uppercase tracking-[.08em] text-[#00629b]">Response time</p>
              <p className="mt-1 text-sm text-[#526975]">We aim to respond within two working days</p>
            </div>
          </div>

          {sent && (
            <div className="mt-6 border-l-4 border-emerald-600 bg-emerald-50 px-5 py-4" role="status">
              <p className="font-bold text-emerald-900">Message submitted</p>
              <p className="mt-1 text-sm text-emerald-800">Thank you. Your message is ready for the IEEE OAU team.</p>
            </div>
          )}
        </div>

        <form
          className="border border-[#dbe5ea] bg-white p-5 shadow-[0_14px_40px_rgba(0,43,73,.08)] sm:p-8"
          onSubmit={submit}
        >
          <div className="mb-7">
            <p className="mb-1 text-xs font-extrabold uppercase tracking-[.08em] text-[#00a0d2]">Send a message</p>
            <h2 className="text-2xl font-bold text-[#002b49]">How can we help?</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-[#002b49]">
              First Name <span className="text-[#00629b]">*</span>
              <input
                className="h-12 w-full border border-[#b8c7cf] bg-white px-4 font-normal text-[#263943] outline-none transition focus:border-[#00629b] focus:ring-2 focus:ring-[#00629b]/15"
                required
                name="firstName"
                autoComplete="given-name"
                placeholder="First name"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#002b49]">
              Last Name
              <input
                className="h-12 w-full border border-[#b8c7cf] bg-white px-4 font-normal text-[#263943] outline-none transition focus:border-[#00629b] focus:ring-2 focus:ring-[#00629b]/15"
                name="lastName"
                autoComplete="family-name"
                placeholder="Last name"
              />
            </label>
          </div>

          <label className="mt-5 grid gap-2 text-sm font-bold text-[#002b49]">
            Email <span className="text-[#00629b]">*</span>
            <input
              className="h-12 w-full border border-[#b8c7cf] bg-white px-4 font-normal text-[#263943] outline-none transition focus:border-[#00629b] focus:ring-2 focus:ring-[#00629b]/15"
              required
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>

          <label className="mt-5 grid gap-2 text-sm font-bold text-[#002b49]">
            Message <span className="text-[#00629b]">*</span>
            <textarea
              className="min-h-36 w-full resize-y border border-[#b8c7cf] bg-white px-4 py-3 font-normal text-[#263943] outline-none transition focus:border-[#00629b] focus:ring-2 focus:ring-[#00629b]/15"
              required
              name="message"
              rows={6}
              placeholder="Tell us how we can help..."
            />
          </label>

          <button
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#00629b] px-5 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#004d79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00629b]"
            type="submit"
          >
            Submit Message
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </InnerPage>
  );
}
