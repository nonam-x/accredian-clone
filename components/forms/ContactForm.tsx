"use client";

import { useState, FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { Loader2, AlertCircle } from "lucide-react";
import { CreateLeadInput } from "@/types/lead";

interface ContactFormProps {
  onSuccess: () => void;
  onCancel?: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

export default function ContactForm({ onSuccess, onCancel }: ContactFormProps) {
  const [formData, setFormData] = useState<CreateLeadInput>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Validate Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    // Validate Email
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Validate Phone Number
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!PHONE_REGEX.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    // Validate Message
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear inline field error on user edit
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (apiError) {
      setApiError(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company ? formData.company.trim() : undefined,
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Reset form state on success
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          message: "",
        });
        setErrors({});
        onSuccess();
      } else {
        setApiError(data.message || "Failed to submit request. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setApiError("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      {/* API Error Banner */}
      {apiError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{apiError}</span>
        </div>
      )}

      {/* Full Name */}
      <Input
        label="Full Name"
        name="fullName"
        type="text"
        placeholder="John Doe"
        required
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        disabled={isSubmitting}
      />

      {/* Email */}
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="john@example.com"
        required
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        disabled={isSubmitting}
      />

      {/* Phone Number */}
      <Input
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="+1 (555) 000-0000"
        required
        value={formData.phone}
        onChange={handleChange}
        error={errors.phone}
        disabled={isSubmitting}
      />

      {/* Company (Optional) */}
      <Input
        label="Company (Optional)"
        name="company"
        type="text"
        placeholder="Acme Inc."
        value={formData.company}
        onChange={handleChange}
        error={errors.company}
        disabled={isSubmitting}
      />

      {/* Message */}
      <Textarea
        label="Message"
        name="message"
        placeholder="How can we help your team?"
        required
        rows={3}
        value={formData.message}
        onChange={handleChange}
        error={errors.message}
        disabled={isSubmitting}
      />

      {/* Form Action Buttons */}
      <div className="flex items-center justify-end gap-3 mt-2 pt-2 border-t border-gray-100">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-universal rounded-lg shadow-md hover:bg-[#1669D9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1A73E8] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed min-w-[130px]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Lead"
          )}
        </button>
      </div>
    </form>
  );
}
