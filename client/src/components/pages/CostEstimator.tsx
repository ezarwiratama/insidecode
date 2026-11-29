"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  Minus,
  Plus,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { cn } from "@/lib/cn";
import {
  ESTIMATOR_SERVICES,
  PRICE_DISCLAIMER,
  SPEED_OPTIONS,
  buildEstimateBrief,
  calculateEstimate,
  formatRupiah,
  toBudgetBucket,
  type EstimatorService,
  type SpeedOption,
} from "@/lib/pricing";

const STEP_LABELS = [
  { id: "layanan", label: "Layanan", helper: "Pilih jenis pekerjaan" },
  { id: "ukuran", label: "Ukuran", helper: "Halaman atau modul" },
  { id: "fitur", label: "Fitur", helper: "Tambahan opsional" },
  { id: "kecepatan", label: "Kecepatan", helper: "Prioritas pengerjaan" },
];

function AnimatedRupiah({ value }: { value: number }) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    if (reduceMotion) {
      current.current = value;
      setDisplay(value);
      return;
    }

    const controls = animate(current.current, value, {
      duration: 0.55,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => {
        current.current = latest;
        setDisplay(latest);
      },
    });

    return () => controls.stop();
  }, [value, reduceMotion]);

  return <>{formatRupiah(Math.round(display))}</>;
}

export function CostEstimator() {
  const [serviceId, setServiceId] = useState(
    ESTIMATOR_SERVICES[0].id,
  );
  const [units, setUnits] = useState(
    ESTIMATOR_SERVICES[0].includedUnits,
  );
  const [featureIds, setFeatureIds] = useState<string[]>([]);
  const [speedId, setSpeedId] = useState<SpeedOption["id"]>("reguler");
  const [step, setStep] = useState(0);

  const service =
    ESTIMATOR_SERVICES.find((item) => item.id === serviceId) ??
    ESTIMATOR_SERVICES[0];
  const speed =
    SPEED_OPTIONS.find((item) => item.id === speedId) ??
    SPEED_OPTIONS[0];

  const selectedFeatures = service.features.filter((feature) =>
    featureIds.includes(feature.id),
  );
  const estimate = calculateEstimate({
    service,
    units,
    featureIds,
    speed,
  });
  const estimateLabel = `${formatRupiah(estimate.min)} – ${formatRupiah(
    estimate.max,
  )}`;
  const budgetBucket = toBudgetBucket(estimate.max);

  const brief = buildEstimateBrief({
    service,
    units,
    featureIds,
    speed,
    estimate,
  });

  const startHref = `/start?package=${service.packageCode}&budget=${encodeURIComponent(
    budgetBucket,
  )}&estimate=${encodeURIComponent(
    estimateLabel,
  )}&brief=${encodeURIComponent(brief)}&source=kalkulator`;

  function chooseService(next: EstimatorService): void {
    setServiceId(next.id);
    setUnits(next.includedUnits);
    setFeatureIds([]);
  }

  function toggleFeature(id: string): void {
    setFeatureIds((current) =>
      current.includes(id)
        ? current.filter((featureId) => featureId !== id)
        : [...current, id],
    );
  }

  function changeUnits(delta: number): void {
    setUnits((current) =>
      Math.min(
        service.maxUnits,
        Math.max(service.includedUnits, current + delta),
      ),
    );
  }

  function goNext(): void {
    setStep((current) => Math.min(STEP_LABELS.length - 1, current + 1));
  }

  function goBack(): void {
    setStep((current) => Math.max(0, current - 1));
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-7">
        <ol className="grid grid-cols-2 border-y border-ink/15 sm:grid-cols-4">
          {STEP_LABELS.map((item, index) => {
            const isActive = index === step;
            const isDone = index < step;

            return (
              <li key={item.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setStep(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={cn(
                    "group flex w-full flex-col gap-1.5 border-ink/10 py-4 pr-3 text-left transition-colors sm:px-4 sm:first:pl-0 sm:[&:not(:first-child)]:border-l",
                    isActive
                      ? "text-ink"
                      : "text-ink/45 hover:text-ink",
                  )}
                >
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em]">
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center border text-[8px]",
                        isActive
                          ? "border-royal bg-royal text-white"
                          : isDone
                            ? "border-royal/40 text-royal"
                            : "border-ink/20 text-ink/40",
                      )}
                    >
                      {isDone ? (
                        <Check size={9} strokeWidth={3} aria-hidden="true" />
                      ) : (
                        String(index + 1).padStart(2, "0")
                      )}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span className="hidden text-[10px] leading-[1.4] text-ink/35 sm:block">
                    {item.helper}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-9 min-h-[360px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            >
              {step === 0 ? (
                <div>
                  <p className="mono-label flex items-center gap-3 text-ink/45">
                    <span className="text-royal">01 /</span>
                    Jenis layanan
                  </p>
                  <h2 className="mt-4 max-w-[24ch] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                    Apa yang ingin Anda bangun?
                  </h2>

                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {ESTIMATOR_SERVICES.map((item) => {
                      const isActive = item.id === service.id;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => chooseService(item)}
                          aria-pressed={isActive}
                          className={cn(
                            "group flex min-h-[112px] flex-col justify-between gap-4 border p-4 text-left transition-colors",
                            isActive
                              ? "border-royal bg-royal/[0.04]"
                              : "border-ink/15 hover:border-ink/40",
                          )}
                        >
                          <span className="flex w-full items-start justify-between gap-3">
                            <span
                              className={cn(
                                "text-[14px] font-semibold leading-[1.3] tracking-[-0.02em]",
                                isActive ? "text-royal" : "text-ink",
                              )}
                            >
                              {item.label}
                            </span>
                            <span
                              className={cn(
                                "flex h-4 w-4 shrink-0 items-center justify-center border",
                                isActive
                                  ? "border-royal bg-royal text-white"
                                  : "border-ink/20 text-transparent",
                              )}
                            >
                              <Check
                                size={9}
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                            </span>
                          </span>
                          <span className="text-[11px] leading-[1.55] text-ink/50">
                            {item.blurb}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div>
                  <p className="mono-label flex items-center gap-3 text-ink/45">
                    <span className="text-royal">02 /</span>
                    Ukuran pekerjaan
                  </p>
                  <h2 className="mt-4 max-w-[26ch] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                    Berapa {service.unitLabel} yang dibutuhkan?
                  </h2>
                  <p className="mt-3 max-w-lg text-[13px] leading-[1.7] text-ink/55">
                    {service.unitHelper} Sudah termasuk{" "}
                    {service.includedUnits} {service.unitLabel} dalam basis
                    layanan.
                  </p>

                  <div className="mt-8 flex items-end justify-between gap-4 border-y border-ink/15 py-5">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                        Jumlah {service.unitLabel}
                      </p>
                      <p className="mt-2 font-mono text-[clamp(2.4rem,5vw,3.6rem)] font-medium leading-[0.9] tracking-[-0.05em] text-royal">
                        {String(units).padStart(2, "0")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => changeUnits(-1)}
                        disabled={units <= service.includedUnits}
                        aria-label={`Kurangi ${service.unitLabel}`}
                        className="flex h-10 w-10 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => changeUnits(1)}
                        disabled={units >= service.maxUnits}
                        aria-label={`Tambah ${service.unitLabel}`}
                        className="flex h-10 w-10 items-center justify-center border border-ink/20 transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-7">
                    <input
                      type="range"
                      min={service.includedUnits}
                      max={service.maxUnits}
                      step={1}
                      value={units}
                      onChange={(event) =>
                        setUnits(Number(event.target.value))
                      }
                      aria-label={`Jumlah ${service.unitLabel}`}
                      className="h-1 w-full cursor-pointer appearance-none rounded-none bg-ink/15 accent-royal"
                    />
                    <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-ink/35">
                      <span>{service.includedUnits} termasuk</span>
                      <span>Maks. {service.maxUnits}</span>
                    </div>
                  </div>

                  <p className="mt-7 text-[11px] leading-[1.6] text-ink/40">
                    Belum yakin jumlahnya? Pilih perkiraan terdekat. Angka
                    ini hanya untuk memberi gambaran, bukan batas keras.
                  </p>
                </div>
              ) : null}

              {step === 2 ? (
                <div>
                  <p className="mono-label flex items-center gap-3 text-ink/45">
                    <span className="text-royal">03 /</span>
                    Fitur tambahan
                  </p>
                  <h2 className="mt-4 max-w-[26ch] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                    Apa yang membuatnya bekerja lebih keras?
                  </h2>
                  <p className="mt-3 max-w-lg text-[13px] leading-[1.7] text-ink/55">
                    Pilih yang benar-benar dibutuhkan sekarang. Fitur lain
                    bisa ditambahkan setelah ruang lingkup disepakati.
                  </p>

                  <div className="mt-6 border-t border-ink/15">
                    {service.features.map((feature) => {
                      const isActive = featureIds.includes(feature.id);

                      return (
                        <button
                          key={feature.id}
                          type="button"
                          onClick={() => toggleFeature(feature.id)}
                          aria-pressed={isActive}
                          className="group flex w-full items-start gap-4 border-b border-ink/10 py-4 text-left"
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors",
                              isActive
                                ? "border-royal bg-royal text-white"
                                : "border-ink/25 text-transparent group-hover:border-ink/50",
                            )}
                          >
                            <Check
                              size={11}
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                              <span className="text-[13px] font-medium leading-[1.4] text-ink">
                                {feature.label}
                              </span>
                              <span className="font-mono text-[9px] tracking-[0.04em] text-ink/40">
                                +{formatRupiah(feature.min)}–
                                {formatRupiah(feature.max)}
                              </span>
                            </span>
                            <span className="mt-1 block text-[11px] leading-[1.55] text-ink/50">
                              {feature.description}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-[11px] leading-[1.6] text-ink/40">
                    {selectedFeatures.length === 0
                      ? "Tidak ada fitur tambahan dipilih."
                      : `${selectedFeatures.length} fitur dipilih.`}{" "}
                    Harga fitur mengikuti tingkat kompleksitas integrasi.
                  </p>
                </div>
              ) : null}

              {step === 3 ? (
                <div>
                  <p className="mono-label flex items-center gap-3 text-ink/45">
                    <span className="text-royal">04 /</span>
                    Kecepatan
                  </p>
                  <h2 className="mt-4 max-w-[26ch] text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                    Seberapa cepat Anda membutuhkannya?
                  </h2>
                  <p className="mt-3 max-w-lg text-[13px] leading-[1.7] text-ink/55">
                    Prioritas mengubah alokasi tim, bukan kualitas hasil.
                    Ruang lingkup tetap ditulis sebelum pekerjaan dimulai.
                  </p>

                  <div className="mt-6 grid gap-2.5">
                    {SPEED_OPTIONS.map((option) => {
                      const isActive = option.id === speed.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSpeedId(option.id)}
                          aria-pressed={isActive}
                          className={cn(
                            "flex items-start justify-between gap-5 border p-4 text-left transition-colors",
                            isActive
                              ? "border-royal bg-royal/[0.04]"
                              : "border-ink/15 hover:border-ink/40",
                          )}
                        >
                          <span className="min-w-0">
                            <span
                              className={cn(
                                "block text-[13px] font-medium",
                                isActive ? "text-royal" : "text-ink",
                              )}
                            >
                              {option.label}
                            </span>
                            <span className="mt-1 block text-[11px] leading-[1.55] text-ink/50">
                              {option.note}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                              isActive
                                ? "border-royal"
                                : "border-ink/25",
                            )}
                          >
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                isActive ? "bg-royal" : "bg-transparent",
                              )}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex items-start gap-3 border border-ink/15 p-4">
                    <Info
                      size={14}
                      className="mt-0.5 shrink-0 text-royal"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] leading-[1.65] text-ink/55">
                      Estimasi ini belum termasuk domain, hosting, pajak, dan
                      biaya layanan pihak ketiga. Semua akan dirinci di
                      penawaran.
                    </p>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink/15 pt-5">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/50 transition-colors hover:text-ink disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft size={12} aria-hidden="true" />
            Sebelumnya
          </button>

          {step < STEP_LABELS.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="group inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-royal hover:border-royal"
            >
              Lanjut
              <ArrowRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            <EditorialButton
              href={startHref}
              variant="lime"
              size="md"
              className="border-ink"
            >
              Bawa ke Brief
            </EditorialButton>
          )}
        </div>
      </div>

      <aside className="min-w-0 lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <div className="bg-ink p-5 text-white sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <p className="mono-label flex items-center gap-2.5 text-white/55">
                <span className="h-1.5 w-1.5 bg-lime" />
                Estimasi langsung
              </p>
              <span className="border border-white/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white/50">
                Paket {service.packageCode}
              </span>
            </div>

            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
              Rentang biaya
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1] tracking-[-0.05em] text-lime">
                <AnimatedRupiah value={estimate.min} />
              </span>
              <span
                aria-hidden="true"
                className="text-[clamp(1.2rem,2.2vw,1.7rem)] text-white/35"
              >
                –
              </span>
              <span className="text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1] tracking-[-0.05em] text-lime">
                <AnimatedRupiah value={estimate.max} />
              </span>
            </div>

            <p className="mt-4 border-l border-lime/50 pl-3 text-[11px] leading-[1.65] text-white/55">
              {PRICE_DISCLAIMER}
            </p>

            <dl className="mt-6 border-t border-white/15 text-[12px]">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5">
                <dt className="text-white/45">Layanan</dt>
                <dd className="text-right text-white/80">{service.label}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5">
                <dt className="text-white/45">
                  {service.unitLabel.charAt(0).toUpperCase() +
                    service.unitLabel.slice(1)}
                </dt>
                <dd className="text-right text-white/80">{units}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5">
                <dt className="text-white/45">Fitur tambahan</dt>
                <dd className="text-right text-white/80">
                  {selectedFeatures.length}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5">
                <dt className="text-white/45">Kecepatan</dt>
                <dd className="text-right text-white/80">{speed.label}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-white/45">Bucket budget</dt>
                <dd className="text-right text-white/80">
                  {budgetBucket}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <EditorialButton
                href={startHref}
                variant="lime"
                size="lg"
                className="w-full"
              >
                Bawa Estimasi ke Brief
              </EditorialButton>
              <p className="mt-3 text-center text-[10px] leading-[1.6] text-white/35">
                Brief terisi otomatis di halaman berikutnya. Anda masih bisa
                mengubahnya sebelum mengirim.
              </p>
            </div>
          </div>

          <div className="mt-4 border border-ink/15 p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
              Catatan
            </p>
            <p className="mt-2 text-[11px] leading-[1.65] text-ink/55">
              Angka ini adalah titik awal untuk berdiskusi, bukan penawaran
              resmi. Harga final ditentukan setelah kebutuhan dibedah
              bersama.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
