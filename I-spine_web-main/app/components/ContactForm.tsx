"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Full name is required."),
  organization: z.string().optional(),
  email: z.string().email("Please provide a valid email address."),
  phone: z.string().optional(),
  engagementArea: z.string().optional(),
  message: z.string().min(10, "Please provide some context (min 10 characters)."),
  preferredContactMethod: z.enum(['email', 'phone', 'whatsapp']),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        preferredContactMethod: 'email',
        engagementArea: 'STRATEGY'
    }
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
        reset();
      } else {
        const errorData = await response.json();
        setStatus("error");
        setErrorMessage(errorData.error || "Failed to submit enquiry. Please try again later.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Network error occurred. Please try again.");
    }
  };

  if (status === "success") {
      return (
          <div className="bg-white border border-apex-blue/10 shadow-sm p-12 text-center h-full flex flex-col justify-center">
              <div className="w-16 h-16 bg-apex-soft text-apex-blue rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
              </div>
              <h3 className="text-2xl font-bold text-apex-deep mb-4">Thank you. Your enquiry has been received.</h3>
              <p className="text-apex-charcoal/70 mb-10 max-w-md mx-auto leading-relaxed">
                  We&apos;ll review the context you&apos;ve shared and follow up through the contact details provided.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/" className="btn-primary w-full sm:w-auto">
                      Back to Home
                  </Link>
                  <Link href="/insights" className="btn-outline w-full sm:w-auto">
                      Explore Insights
                  </Link>
              </div>
          </div>
      );
  }

  return (
    <div className="bg-white border border-apex-soft shadow-sm p-8 md:p-12 relative overflow-hidden">
        {/* Subtle decorative accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-apex-blue"></div>

        {status === "error" && (
            <div className="bg-red-50 border border-red-100 text-red-800 p-4 mb-8 text-sm">
                {errorMessage}
                <button onClick={() => setStatus("idle")} className="ml-2 underline font-medium hover:text-red-900">Try Again</button>
            </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                        Full Name *
                    </label>
                    <input
                        {...register("name")}
                        className={`w-full px-4 py-3 bg-apex-soft/30 border ${errors.name ? 'border-red-400 focus:border-red-500 focus:ring-red-500' : 'border-apex-soft focus:border-apex-blue focus:ring-apex-blue'} text-apex-charcoal placeholder-apex-charcoal/30 focus:outline-none focus:ring-1 transition-all`}
                        placeholder="e.g. Jane Doe"
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-2 font-medium">{errors.name.message}</p>}
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                        Organization / Institution
                    </label>
                    <input
                        {...register("organization")}
                        className="w-full px-4 py-3 bg-apex-soft/30 border border-apex-soft text-apex-charcoal placeholder-apex-charcoal/30 focus:outline-none focus:border-apex-blue focus:ring-1 focus:ring-apex-blue transition-all"
                        placeholder="Optional"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                        Email Address *
                    </label>
                    <input
                        {...register("email")}
                        className={`w-full px-4 py-3 bg-apex-soft/30 border ${errors.email ? 'border-red-400 focus:border-red-500 focus:ring-red-500' : 'border-apex-soft focus:border-apex-blue focus:ring-apex-blue'} text-apex-charcoal placeholder-apex-charcoal/30 focus:outline-none focus:ring-1 transition-all`}
                        placeholder="e.g. jane@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-2 font-medium">{errors.email.message}</p>}
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                        Phone / WhatsApp
                    </label>
                    <input
                        {...register("phone")}
                        className="w-full px-4 py-3 bg-apex-soft/30 border border-apex-soft text-apex-charcoal placeholder-apex-charcoal/30 focus:outline-none focus:border-apex-blue focus:ring-1 focus:ring-apex-blue transition-all"
                        placeholder="Optional"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                        What would you like to discuss?
                    </label>
                    <select
                        {...register("engagementArea")}
                        className="w-full px-4 py-3 bg-apex-soft/30 border border-apex-soft text-apex-charcoal focus:outline-none focus:border-apex-blue focus:ring-1 focus:ring-apex-blue transition-all appearance-none"
                    >
                        <option value="STRATEGY">Strategic Questions</option>
                        <option value="RESEARCH">Research Requirement</option>
                        <option value="COMMUNICATION">Strategic Communication</option>
                        <option value="ENGAGEMENT">Public Engagement</option>
                        <option value="OTHER">Other Enquiry</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                        Preferred Contact Method
                    </label>
                    <select
                        {...register("preferredContactMethod")}
                        className="w-full px-4 py-3 bg-apex-soft/30 border border-apex-soft text-apex-charcoal focus:outline-none focus:border-apex-blue focus:ring-1 focus:ring-apex-blue transition-all appearance-none"
                    >
                        <option value="email">Email</option>
                        <option value="phone">Phone Call</option>
                        <option value="whatsapp">WhatsApp</option>
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-apex-deep mb-3">
                    Tell us what you&apos;re working on *
                </label>
                <textarea
                    {...register("message")}
                    rows={5}
                    className={`w-full px-4 py-3 bg-apex-soft/30 border ${errors.message ? 'border-red-400 focus:border-red-500 focus:ring-red-500' : 'border-apex-soft focus:border-apex-blue focus:ring-apex-blue'} text-apex-charcoal placeholder-apex-charcoal/30 focus:outline-none focus:ring-1 transition-all resize-none`}
                    placeholder="Provide a brief context of your challenge, objective, or requirement..."
                />
                {errors.message && <p className="text-red-500 text-xs mt-2 font-medium">{errors.message.message}</p>}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-[10px] text-apex-charcoal/50 leading-relaxed max-w-sm">
                    Please share only information necessary to help us understand your enquiry. Do not include highly sensitive personal information or confidential material.
                </p>
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full sm:w-auto bg-apex-blue hover:bg-apex-deep text-white font-bold text-sm uppercase tracking-widest py-4 px-8 transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center whitespace-nowrap"
                >
                    {status === "loading" ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Processing
                        </>
                    ) : "Start the Conversation"}
                </button>
            </div>
        </form>
    </div>
  );
}
