"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  restaurant: string;
  challenge: string;
  message: string;
};

const CHALLENGES = [
  "I'm not showing up on Google",
  "My social media isn't generating customers",
  "My ads are not delivering ROI",
  "I need more reviews",
  "My reputation has bad reviews",
  "I need a better website",
  "Something else",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // TODO: connect to form backend (GHL webhook, Resend, etc.)
    console.log("Form submitted:", data);
    await new Promise((r) => setTimeout(r, 800)); // simulate async
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-12 h-12 rounded-sm bg-[#b83a2e]/15 border border-[#b83a2e]/30 flex items-center justify-center mb-6">
          <span className="text-xl text-[#b83a2e]">✓</span>
        </div>
        <h3
          className="text-[18px] font-black uppercase tracking-tight text-white mb-3"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          You&apos;re Booked!
        </h3>
        <p
          className="text-[13px] text-white/45 max-w-sm leading-relaxed"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          We&apos;ll reach out within 24 hours to confirm your strategy call.
          Talk soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Full Name *
          </label>
          <input
            {...register("name", { required: "Required" })}
            placeholder="Your name"
            className="w-full bg-white/4 border border-white/10 text-white placeholder-white/20 text-[13px] px-4 py-3 rounded-sm focus:outline-none focus:border-[#b83a2e]/60 transition-colors"
            style={{ fontFamily: "var(--font-inter)" }}
          />
          {errors.name && (
            <p className="mt-1 text-[11px] text-[#b83a2e]">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label
            className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Email *
          </label>
          <input
            {...register("email", {
              required: "Required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
            })}
            type="email"
            placeholder="you@restaurant.com"
            className="w-full bg-white/4 border border-white/10 text-white placeholder-white/20 text-[13px] px-4 py-3 rounded-sm focus:outline-none focus:border-[#b83a2e]/60 transition-colors"
            style={{ fontFamily: "var(--font-inter)" }}
          />
          {errors.email && (
            <p className="mt-1 text-[11px] text-[#b83a2e]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Phone + Restaurant */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Phone
          </label>
          <input
            {...register("phone")}
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="w-full bg-white/4 border border-white/10 text-white placeholder-white/20 text-[13px] px-4 py-3 rounded-sm focus:outline-none focus:border-[#b83a2e]/60 transition-colors"
            style={{ fontFamily: "var(--font-inter)" }}
          />
        </div>
        <div>
          <label
            className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Restaurant Name *
          </label>
          <input
            {...register("restaurant", { required: "Required" })}
            placeholder="Your restaurant's name"
            className="w-full bg-white/4 border border-white/10 text-white placeholder-white/20 text-[13px] px-4 py-3 rounded-sm focus:outline-none focus:border-[#b83a2e]/60 transition-colors"
            style={{ fontFamily: "var(--font-inter)" }}
          />
          {errors.restaurant && (
            <p className="mt-1 text-[11px] text-[#b83a2e]">
              {errors.restaurant.message}
            </p>
          )}
        </div>
      </div>

      {/* Biggest challenge */}
      <div>
        <label
          className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Biggest Challenge *
        </label>
        <select
          {...register("challenge", { required: "Required" })}
          className="w-full bg-white/4 border border-white/10 text-white text-[13px] px-4 py-3 rounded-sm focus:outline-none focus:border-[#b83a2e]/60 transition-colors appearance-none cursor-pointer"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          <option value="" className="bg-[#16101a]">
            Select your biggest challenge...
          </option>
          {CHALLENGES.map((c) => (
            <option key={c} value={c} className="bg-[#16101a]">
              {c}
            </option>
          ))}
        </select>
        {errors.challenge && (
          <p className="mt-1 text-[11px] text-[#b83a2e]">
            {errors.challenge.message}
          </p>
        )}
      </div>

      {/* Optional message */}
      <div>
        <label
          className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-2"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Anything else we should know?
        </label>
        <textarea
          {...register("message")}
          rows={3}
          placeholder="Tell us more about your restaurant and goals..."
          className="w-full bg-white/4 border border-white/10 text-white placeholder-white/20 text-[13px] px-4 py-3 rounded-sm focus:outline-none focus:border-[#b83a2e]/60 transition-colors resize-none"
          style={{ fontFamily: "var(--font-inter)" }}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#b83a2e] hover:bg-[#962f25] disabled:opacity-60 text-white text-[10px] font-black uppercase tracking-[0.2em] py-4 rounded-sm transition-colors duration-200 mt-2"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        {isSubmitting ? "Sending..." : "Book My Free Strategy Call"}
      </button>

      <p
        className="text-center text-[11px] text-white/25"
        style={{ fontFamily: "var(--font-inter)" }}
      >
        No credit card · No commitment · 100% free
      </p>
    </form>
  );
}
