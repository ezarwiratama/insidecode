"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, Check, Globe } from "lucide-react";
import { useState } from "react";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { PUBLIC_API_URL, getWhatsAppLink } from "@/lib/site";
import type { InquiryResponse } from "@/lib/types";

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM = {
  websiteUrl: "",
  clientName: "",
  whatsapp: "",
};

function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  return /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
}

function deriveBusinessName(url: string): string {
  try {
    const host = new URL(normalizeUrl(url)).hostname.replace(/^www\./i, "");
    return host ? `Audit ${host}` : "Audit Website";
  } catch {
    return "Audit Website";
  }
}

export function AuditForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<InquiryResponse | null>(null);

  function updateField(field: keyof typeof EMPTY_FORM, value: string): void {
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

    const websiteUrl = normalizeUrl(form.websiteUrl);

    try {
      const response = await fetch(`${PUBLIC_API_URL}/api/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          clientName: form.clientName,
          businessName: deriveBusinessName(websiteUrl),
          whatsapp: form.whatsapp,
          serviceCategory: "AUDIT",
          budgetRange: "Belum tahu, butuh arahan",
          projectBrief: [
            `Permintaan audit website gratis untuk ${websiteUrl}.`,
            "",
            "Mohon tinjau struktur halaman, kecepatan, SEO dasar, dan alur konversi.",
            "Saya ingin tahu bagian mana yang paling perlu diperbaiki lebih dulu.",
          ].join("\n"),
          source: "audit",
        }),
      });

      const payload = (await response.json()) as
        | InquiryResponse
        | { message?: string };

      if (!response.ok) {
        throw new Error(
          payload.message ??
            "Permintaan audit belum bisa dikirim. Coba lagi sebentar.",
        );
      }

      setResult(payload as InquiryResponse);
      setStatus("success");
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
    setForm(EMPTY_FORM);
    setResult(null);
    setStatus("idle");
    setErrorMessage("");
  }

  return (
    <div className="bg-ink p-5 text-white sm:p-8 lg:p-10">
      <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-lime" />
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">
            Audit / Tanpa biaya
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/30">
          Respons &lt; 2 hari kerja
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" && result ? (
          <motion.div
            key="audit-confirmation"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            aria-live="polite"
          >
            <span className="flex h-12 w-12 items-center justify-center bg-lime text-ink">
              <Check size={22} strokeWidth={2} aria-hidden="true" />
            </span>

            <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
              Permintaan diterima
            </p>
            <h3 className="mt-3 max-w-md text-[clamp(1.7rem,3.2vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
              Terima kasih, {result.data.clientName.split(" ")[0]}.
              <br />
              <span className="font-serif font-normal italic text-white/70">
                Audit akan kami susun.
              </span>
            </h3>
            <p className="mt-5 max-w-md text-sm leading-[1.75] text-white/65 text-pretty">
              Kami akan memeriksa{" "}
              <span className="text-white">
                {result.data.businessName.replace(/^Audit\s+/i, "")}
              </span>{" "}
              lebih dulu, lalu menghubungi Anda lewat WhatsApp dengan temuan
              utama.
            </p>

            <div className="mt-auto pt-8">
              <EditorialButton
                href={getWhatsAppLink(
                  `Halo Inside Code, saya baru meminta audit website ${result.data.businessName.replace(
                    /^Audit\s+/i,
                    "",
                  )}. Mohon dibantu untuk langkah berikutnya.`,
                )}
                external
                variant="lime"
                size="lg"
                className="w-full"
              >
                Lanjut ke WhatsApp
              </EditorialButton>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/25">
                  ID Audit / {result.data.id.slice(0, 8)}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="self-start font-mono text-[8px] uppercase tracking-[0.1em] text-white/35 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white sm:self-auto"
                >
                  Ajukan website lain
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="audit-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
              Mulai dari alamat website
            </p>
            <h2 className="mt-3 max-w-[22ch] text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
              Kami lihat dulu apa yang{" "}
              <span className="font-serif font-normal italic text-white/70">
                bisa diperbaiki.
              </span>
            </h2>

            <div className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="websiteUrl"
                  className="field-label text-white/45"
                >
                  URL website <span className="text-lime">*</span>
                </label>
                <div className="flex items-center gap-3 border-b border-white/20 py-3 focus-within:border-lime">
                  <Globe
                    size={15}
                    className="shrink-0 text-white/35"
                    aria-hidden="true"
                  />
                  <input
                    id="websiteUrl"
                    name="websiteUrl"
                    type="text"
                    required
                    minLength={4}
                    maxLength={200}
                    inputMode="url"
                    autoComplete="url"
                    value={form.websiteUrl}
                    onChange={(event) =>
                      updateField("websiteUrl", event.target.value)
                    }
                    placeholder="https://usahaku.id"
                    className="w-full rounded-none border-0 bg-transparent p-0 font-sans text-[15px] text-white outline-none placeholder:text-white/30"
                    disabled={status === "submitting"}
                  />
                </div>
              </div>

              <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="auditName"
                    className="field-label text-white/45"
                  >
                    Nama <span className="text-lime">*</span>
                  </label>
                  <input
                    id="auditName"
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
                    htmlFor="auditWhatsapp"
                    className="field-label text-white/45"
                  >
                    Nomor WhatsApp <span className="text-lime">*</span>
                  </label>
                  <input
                    id="auditWhatsapp"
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
              </div>
            </div>

            {status === "error" ? (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 border border-lime/30 bg-lime/5 px-4 py-3 text-xs leading-relaxed text-lime"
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
                      "Halo Inside Code, saya ingin meminta audit website gratis.",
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

            <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[280px] text-xs leading-[1.6] text-white/45">
                Data hanya untuk mengirim hasil audit. Tidak ada biaya dan
                tidak ada langganan.
              </p>
              <EditorialButton
                type="submit"
                variant="lime"
                size="lg"
                disabled={status === "submitting"}
                className="w-full shrink-0 sm:w-auto"
              >
                {status === "submitting"
                  ? "Mengirim..."
                  : "Minta Audit Gratis"}
              </EditorialButton>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
