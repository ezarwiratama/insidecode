/**
 * The four-stage workflow shared by the homepage section and the
 * expanded `/cara-pesan` guide. Keeping one source prevents the two
 * pages from drifting apart.
 */
export const WORKFLOW_STEPS = [
  {
    index: "01",
    title: "Bedah Kebutuhan",
    copy: "Target, fitur inti, dan ruang lingkup disepakati.",
  },
  {
    index: "02",
    title: "Desain & Struktur",
    copy: "Wireframe dan arsitektur sistem disusun bersama.",
  },
  {
    index: "03",
    title: "Development",
    copy: "Kode ditulis dengan preview staging dan progres berkala.",
  },
  {
    index: "04",
    title: "Launch & Pendampingan",
    copy: "Rilis ke domain resmi, serah terima, dan pendampingan 30 hari.",
  },
] as const;
