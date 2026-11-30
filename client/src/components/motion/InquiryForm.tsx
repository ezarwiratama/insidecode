"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { useInquiryIntentOptional } from "@/components/inquiry/InquiryIntent";
import { trackEvent } from "@/lib/analytics";
import { PUBLIC_API_URL, getWhatsAppLink } from "@/lib/site";
import { cn } from "@/lib/cn";
import type {
  InquiryPayload,
  InquiryResponse,
  ServicePackage,
} from "@/lib/types";

const EMPTY_FORM: InquiryPayload = {
  clientName: "",
  businessName: "",
  whatsapp: "",
  serviceCategory: "",
  budgetRange: "",
  projectBrief: "",
};

const budgetOptions = [
  "Di bawah Rp 3 juta",
  "Rp 3–7 juta",
  "Rp 7–15 juta",
  "Rp 15–30 juta",
  "Di atas Rp 30 juta",
  "Belum tahu, butuh arahan",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export function InquiryForm({
  packages,
  initialService,
  initialBrief,
  initialBudget,
  initialSource,
  initialPackageCode,
  initialEstimatedBudget,
}: {
  packages: ServicePackage[];
  initialService?: string;
  initialBrief?: string;
  initialBudget?: string;
  initialSource?: string;
  initialPackageCode?: string;
  initialEstimatedBudget?: string;
}) {
  const intent = useInquiryIntentOptional();
  const selectedService = intent?.selectedService ?? "";

  function createInitialForm(): InquiryPayload {
    return {
      ...EMPTY_FORM,
      serviceCategory: initialService ?? "",
      budgetRange: initialBudget ?? "",
      projectBrief: initialBrief ?? "",
      ...(initialSource ? { source: initialSource } : {}),
      ...(initialPackageCode
        ? { packageCode: initialPackageCode }
        : {}),
      ...(initialEstimatedBudget
        ? { estimatedBudget: initialEstimatedBudget }
        : {}),
    };
  }

  const [form, setForm] = useState<InquiryPayload>(createInitialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<InquiryResponse | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    setForm((current) => ({
      ...current,
      serviceCategory: selectedService,
    }));
  }, [selectedService]);

  function updateField(
    field: keyof InquiryPayload,
    value: string,
  ): void {
    setForm((current) => ({ ...current, [field]: value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/inquiries`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        },
      );

      const payload = (await response.json()) as
        | InquiryResponse
        | { message?: string };

      if (!response.ok) {
        throw new Error(
          payload.message ??
            "Brief belum bisa dikirim. Coba lagi sebentar.",
        );
      }

      setResult(payload as InquiryResponse);
      setStatus("success");
      trackEvent("form_submit", {
        service: form.serviceCategory,
        budget: form.budgetRange,
        package_code: form.packageCode ?? null,
        source: form.source ?? "homepage",
      });
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Koneksi ke server terputus. Silakan hubungi kami via WhatsApp.",
      );
    }
  }

  function resetForm(): void {
    setForm(createInitialForm());
    setResult(null);
    setStatus("idle");
    setErrorMessage("");
  }

  return (
    <motion.div layout transition={{ duration: 0.45, ease: EDITORIAL_EASE }}>
      <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-lime" />
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">
            Inquiry / Brief Proyek
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
          Respons &lt; 1 hari kerja
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" && result ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="flex flex-col"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-5">
              <span className="flex h-12 w-12 items-center justify-center bg-lime text-ink">
                <Check size={22} strokeWidth={2} />
              </span>
              <span className="border border-lime/30 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                Brief / Diterima
              </span>
            </div>

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
              Langkah berikutnya
            </p>
            <h3 className="mt-3 max-w-lg text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
              Terima kasih, {result.data.clientName.split(" ")[0]}.
              <br />
              <span className="font-serif font-normal italic text-white/70">
                Brief-mu sudah masuk.
              </span>
            </h3>
            <p className="mt-5 max-w-lg text-sm leading-[1.75] text-white/70 text-pretty">
              Lanjut ke WhatsApp agar percakapan untuk{" "}
              <span className="text-white">
                {result.data.businessName}
              </span>{" "}
              bisa segera dimulai.
            </p>

            <div className="mt-7 grid gap-3 border-y border-white/15 py-4 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                  Layanan
                </p>
                <p className="mt-1 text-[13px] text-white/75">
                  {result.data.serviceCategory}
                </p>
              </div>
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
                  Estimasi budget
                </p>
                <p className="mt-1 text-[13px] text-white/75">
                  {result.data.budgetRange}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-8">
              <EditorialButton
                href={result.whatsappHandoffUrl}
                external
                variant="lime"
                size="lg"
                className="w-full"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: "form_thank_you",
                  })
                }
              >
                Lanjut ke WhatsApp
              </EditorialButton>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">
                  ID Brief / {result.data.id.slice(0, 8)}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="self-start font-mono text-[8px] uppercase tracking-[0.1em] text-white/35 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white sm:self-auto"
                >
                  Kirim brief lain
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="inquiry-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="space-y-6"
          >
            {initialEstimatedBudget ? (
              <div className="flex flex-col gap-1 border border-lime/25 bg-lime/[0.06] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
                  Estimasi kalkulator
                </span>
                <span className="text-[13px] text-white/80">
                  {initialEstimatedBudget}
                </span>
              </div>
            ) : null}

            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <label htmlFor="clientName" className="field-label text-white/70">
                  Nama <span className="text-lime">*</span>
                </label>
                <input
                  id="clientName"
                  name="clientName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  value={form.clientName}
                  onChange={(event) =>
                    updateField("clientName", event.target.value)
                  }
                  placeholder="Nama kamu"
                  className="editorial-input"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label
                  htmlFor="businessName"
                  className="field-label text-white/70"
                >
                  Usaha <span className="text-lime">*</span>
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={140}
                  autoComplete="organization"
                  value={form.businessName}
                  onChange={(event) =>
                    updateField("businessName", event.target.value)
                  }
                  placeholder="Nama usaha"
                  className="editorial-input"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label
                  htmlFor="whatsapp"
                  className="field-label text-white/70"
                >
                  Nomor WhatsApp <span className="text-lime">*</span>
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  required
                  minLength={9}
                  maxLength={24}
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(event) =>
                    updateField("whatsapp", event.target.value)
                  }
                  placeholder="0812 3456 7890"
                  className="editorial-input"
                  disabled={status === "submitting"}
                />
              </div>

              <div>
                <label
                  htmlFor="serviceCategory"
                  className="field-label text-white/70"
                >
                  Layanan <span className="text-lime">*</span>
                </label>
                <div className="relative">
                  <select
                    id="serviceCategory"
                    name="serviceCategory"
                    required
                    value={form.serviceCategory}
                    onChange={(event) =>
                      updateField("serviceCategory", event.target.value)
                    }
                    className={cn(
                      "editorial-select",
                      !form.serviceCategory && "text-white/30",
                    )}
                    disabled={status === "submitting"}
                  >
                    <option value="" disabled>
                      Pilih layanan
                    </option>
                    {packages.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                    <option value="Konsultasi / Belum yakin">
                      Konsultasi / Belum yakin
                    </option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-white/40"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="budgetRange"
                  className="field-label text-white/70"
                >
                  Budget <span className="text-lime">*</span>
                </label>
                <div className="relative">
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    required
                    value={form.budgetRange}
                    onChange={(event) =>
                      updateField("budgetRange", event.target.value)
                    }
                    className={cn(
                      "editorial-select",
                      !form.budgetRange && "text-white/30",
                    )}
                    disabled={status === "submitting"}
                  >
                    <option value="" disabled>
                      Pilih budget
                    </option>
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-white/40"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="projectBrief"
                  className="field-label text-white/70"
                >
                  Brief <span className="text-lime">*</span>
                </label>
                <textarea
                  id="projectBrief"
                  name="projectBrief"
                  required
                  minLength={20}
                  maxLength={2000}
                  rows={4}
                  value={form.projectBrief}
                  onChange={(event) =>
                    updateField("projectBrief", event.target.value)
                  }
                  placeholder="Apa yang ingin dibangun atau diperbaiki?"
                  className="editorial-input min-h-[112px] resize-y"
                  disabled={status === "submitting"}
                />
                <div className="mt-2 flex justify-end">
                  <span className="shrink-0 font-mono text-[8px] text-white/30">
                    {form.projectBrief.length}/2000
                  </span>
                </div>
              </div>
            </div>

            {status === "error" ? (
              <div
                role="alert"
                className="flex items-start gap-3 border border-lime/30 bg-lime/5 px-4 py-3 text-xs leading-relaxed text-lime"
              >
                <AlertCircle
                  size={14}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p>{errorMessage}</p>
                  <a
                    href={getWhatsAppLink(
                      "Halo Inside Code, saya ingin berdiskusi tentang proyek digital untuk usaha saya.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 underline underline-offset-2"
                  >
                    Hubungi via WhatsApp
                    <ArrowUpRight size={10} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : null}

            <div className="pt-1">
              <EditorialButton
                type="submit"
                variant="lime"
                size="lg"
                disabled={status === "submitting"}
                className="w-full"
              >
                {status === "submitting"
                  ? "Mengirim..."
                  : "Kirim Brief Proyek"}
              </EditorialButton>
              <p className="mt-3 text-label leading-[1.6] text-white/50">
                Data hanya untuk membalas inquiry.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
