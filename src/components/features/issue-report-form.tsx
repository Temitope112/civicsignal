"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Send,
  X,
} from "lucide-react";

import { saveCommunityIssue } from "@/lib/issue-storage";
import type { CommunityIssue, IssueCategory } from "@/types/issue";
import Image from "next/image";
const categories: IssueCategory[] = [
  "Roads & drainage",
  "Street lighting",
  "Waste management",
  "Public facilities",
];

type ReportFormData = {
  title: string;
  description: string;
  category: IssueCategory | "";
  location: string;
  photoDataUrl: string;
};

const initialFormData: ReportFormData = {
  title: "",
  description: "",
  category: "",
  location: "",
  photoDataUrl: "",
};

const steps = ["Issue details", "Location & evidence", "Review"];

export function IssueReportForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [photoName, setPhotoName] = useState("");
  const [error, setError] = useState("");
  const [submittedReference, setSubmittedReference] = useState("");

  function updateField<K extends keyof ReportFormData>(
    field: K,
    value: ReportFormData[K],
  ) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setError("");
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 500 * 1024) {
      setError("Please choose an image smaller than 500 KB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField("photoDataUrl", reader.result);
        setPhotoName(file.name);
      }
    };

    reader.onerror = () => {
      setError("We couldn't read that image. Please try another one.");
    };

    reader.readAsDataURL(file);
  }

  function validateStep(): boolean {
    if (step === 1) {
      if (!formData.category) {
        setError("Please select an issue category.");
        return false;
      }

      if (formData.title.trim().length < 5) {
        setError("Please enter a title with at least 5 characters.");
        return false;
      }

      if (formData.description.trim().length < 20) {
        setError("Please provide at least 20 characters describing the issue.");
        return false;
      }
    }

    if (step === 2 && formData.location.trim().length < 5) {
      setError("Please provide a more specific location.");
      return false;
    }

    setError("");
    return true;
  }

  function handleNext() {
    if (validateStep()) {
      setStep((current) => Math.min(current + 1, 3));
    }
  }

  function handleBack() {
    setError("");
    setStep((current) => Math.max(current - 1, 1));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateStep()) return;

    const year = new Date().getFullYear();
    const reference = `CIV-${year}-${crypto
      .randomUUID()
      .replaceAll("-", "")
      .slice(0, 8)
      .toUpperCase()}`;

    const newIssue: CommunityIssue = {
      id: crypto.randomUUID(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category as IssueCategory,
      location: formData.location.trim(),
      reportedAt: "Just now",
      status: "Reported",
      reference,
      supporters: 0,
      ...(formData.photoDataUrl ? { photoDataUrl: formData.photoDataUrl } : {}),
    };

    try {
      saveCommunityIssue(newIssue);
      setSubmittedReference(reference);
    } catch {
      setError(
        "We couldn't save this report in your browser. Try a smaller image or remove the photo.",
      );
    }
  }

  if (submittedReference) {
    return (
      <section className="py-16 text-center sm:py-24">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e9f3ef] text-resolved">
          <CheckCircle2 size={32} />
        </span>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-resolved">
          Report saved
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
          Your report is ready.
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
          Your report has been saved in this browser. You can use its reference
          number to identify it in this demonstration.
        </p>

        <div className="mx-auto mt-8 max-w-sm rounded-xl border border-border bg-surface p-5">
          <p className="text-xs text-muted">Your reference number</p>
          <p className="mt-2 font-mono text-lg font-semibold tracking-wider text-ink">
            {submittedReference}
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/explore"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
          >
            Explore reports
            <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            onClick={() => {
              setFormData(initialFormData);
              setPhotoName("");
              setStep(1);
              setSubmittedReference("");
            }}
            className="h-11 rounded-lg border border-border bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
          >
            Submit another report
          </button>
        </div>

        <p className="mt-8 text-xs text-muted">
          This prototype does not transmit reports to public authorities.
        </p>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">
          Make your voice visible
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Report a community issue.
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted">
          Tell us what is happening in your neighbourhood. Provide clear details
          so the issue can be documented.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between gap-2">
            {steps.map((label, index) => {
              const number = index + 1;
              const active = step === number;
              const completed = step > number;

              return (
                <div key={label} className="flex flex-1 items-center gap-2">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                      completed
                        ? "bg-resolved text-white"
                        : active
                          ? "bg-ink text-white"
                          : "bg-canvas text-muted"
                    }`}
                  >
                    {completed ? <CheckCircle2 size={16} /> : number}
                  </span>

                  <span
                    className={`hidden text-xs font-medium sm:block ${
                      active ? "text-ink" : "text-muted"
                    }`}
                  >
                    {label}
                  </span>

                  {index < steps.length - 1 && (
                    <span className="mx-1 h-px flex-1 bg-border" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 h-1 overflow-hidden rounded-full bg-canvas">
            <div
              className="h-full rounded-full bg-coral transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-ink">
                  Tell us about the issue
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Start with the type of problem and what you have noticed.
                </p>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Issue category
                </label>

                <select
                  id="category"
                  value={formData.category}
                  onChange={(event) =>
                    updateField(
                      "category",
                      event.target.value as IssueCategory | "",
                    )
                  }
                  className="h-12 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink outline-none focus:border-coral"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Issue title
                </label>

                <input
                  id="title"
                  value={formData.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  maxLength={100}
                  placeholder="e.g. Broken streetlight near the junction"
                  className="h-12 w-full rounded-lg border border-border bg-white px-3 text-sm text-ink outline-none focus:border-coral"
                />
                <p className="mt-2 text-right text-xs text-muted">
                  {formData.title.length}/100
                </p>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  maxLength={1000}
                  rows={5}
                  placeholder="Describe what happened, how it affects the community, and any important details..."
                  className="w-full resize-y rounded-lg border border-border bg-white p-3 text-sm leading-6 text-ink outline-none focus:border-coral"
                />

                <p className="mt-2 text-right text-xs text-muted">
                  {formData.description.length}/1000
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-ink">
                  Where is it happening?
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Give residents enough information to identify the location.
                </p>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Street and neighbourhood
                </label>

                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />

                  <input
                    id="location"
                    value={formData.location}
                    onChange={(event) =>
                      updateField("location", event.target.value)
                    }
                    maxLength={150}
                    placeholder="e.g. Unity Road, Central District"
                    className="h-12 w-full rounded-lg border border-border bg-white pl-10 pr-3 text-sm text-ink outline-none focus:border-coral"
                  />
                </div>
              </div>

              <div>
                <p
                  id="photo-label"
                  className="mb-2 block text-sm font-medium text-ink"
                >
                  Photo evidence
                  <span className="ml-2 font-normal text-muted">
                    (optional)
                  </span>
                </p>

                <div className="rounded-xl has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-coral">
                  <label
                    htmlFor="photo"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border bg-canvas px-5 py-8 text-center transition-colors hover:border-coral"
                  >
                    {formData.photoDataUrl ? (
                      <Image
                        src={formData.photoDataUrl}
                        alt="Selected issue evidence"
                        width={480}
                        height={320}
                        unoptimized
                        className="mb-4 max-h-48 w-auto rounded-lg object-contain"
                      />
                    ) : (
                      <ImagePlus size={26} className="text-muted" />
                    )}

                    <span className="mt-2 text-sm font-semibold text-ink">
                      {photoName || "Choose a photo"}
                    </span>

                    <span className="mt-1 text-xs text-muted">
                      JPG, PNG or WebP · Maximum 500 KB
                    </span>
                  </label>

                  <input
                    id="photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    aria-labelledby="photo-label"
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </div>

                {formData.photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      updateField("photoDataUrl", "");
                      setPhotoName("");
                    }}
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-coral"
                  >
                    <X size={14} />
                    Remove photo
                  </button>
                )}
              </div>

              <p className="rounded-lg bg-canvas p-4 text-xs leading-5 text-muted">
                Only share photos that are relevant to the issue. Avoid
                including identifiable people, private documents or sensitive
                personal information.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-ink">
                  Review your report
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Check the information below before saving your report.
                </p>
              </div>

              <div className="divide-y divide-border rounded-xl border border-border">
                <div className="p-5">
                  <p className="text-xs text-muted">Category</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {formData.category}
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs text-muted">Issue title</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {formData.title}
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs text-muted">Description</p>
                  <p className="mt-1 text-sm leading-6 text-ink">
                    {formData.description}
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs text-muted">Location</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {formData.location}
                  </p>
                </div>

                <div className="p-5">
                  <p className="text-xs text-muted">Photo evidence</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {photoName || "No photo attached"}
                  </p>
                </div>
              </div>

              <p className="rounded-lg bg-canvas p-4 text-xs leading-5 text-muted">
                By submitting, you confirm that the information provided is
                accurate to the best of your knowledge. This demonstration saves
                your report only in this browser.
              </p>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-lg bg-[#fff1e9] p-3 text-sm text-[#c56a3e]"
            >
              {error}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <Link
                href="/"
                className="text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                Cancel
              </Link>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
              >
                Continue
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-coral px-5 text-sm font-semibold text-white transition-colors hover:bg-[#d96143]"
              >
                Submit report
                <Send size={16} />
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
