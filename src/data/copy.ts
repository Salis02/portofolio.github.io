import type { Locale } from "./map";

export interface DistrictLabel {
  name: string;
  subtitle: string;
}

export interface MapCopy {
  siteTitle: string;
  shortTitle: string;
  prototypeBadge: string;
  hint: string;
  menuLabel: string;
  languageLabel: string;
  busRouteLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  resetViewLabel: string;
  selectedPrefix: string;
  avatarStates: {
    idle: string;
    walking: string;
    lifted: string;
  };
  districts: Record<string, DistrictLabel>;
}

export const MAP_COPY: Record<Locale, MapCopy> = {
  en: {
    siteTitle: "Salis Nizar — Career City Map",
    shortTitle: "Salis Nizar",
    prototypeBadge: "Stage 3",
    hint: "Drag the avatar or tap a place",
    menuLabel: "Open menu",
    languageLabel: "Language",
    busRouteLabel: "Bus Route (Experience)",
    zoomInLabel: "Zoom in",
    zoomOutLabel: "Zoom out",
    resetViewLabel: "Reset view",
    selectedPrefix: "At:",
    avatarStates: {
      idle: "Idle",
      walking: "Walking",
      lifted: "Lifted",
    },
    districts: {
      hospital: { name: "Hospital", subtitle: "SIMRS" },
      workshop: { name: "Workshop", subtitle: "Skills" },
      lab_campus: { name: "Lab & Campus", subtitle: "Projects & Thesis" },
      city_hall: { name: "City Hall", subtitle: "About Me" },
      office_park: { name: "Office Park", subtitle: "HR & Multimedia" },
      post_office: { name: "Post Office", subtitle: "Contact" },
      gate: { name: "City Gate", subtitle: "Start" },
      parking_area: { name: "Parking Area", subtitle: "MOC Park" },
      bus_soko: { name: "Soko", subtitle: "Bus Stop 1" },
      bus_wesclic: { name: "Wesclic", subtitle: "Bus Stop 2" },
      bus_merapi: { name: "Merapi", subtitle: "Bus Stop 3" },
      bus_itm: { name: "Indo Tekno Medic", subtitle: "Bus Stop 4" },
    },
  },
  id: {
    siteTitle: "Salis Nizar — Peta Kota Karier",
    shortTitle: "Salis Nizar",
    prototypeBadge: "Tahap 3",
    hint: "Seret avatar atau ketuk sebuah tempat",
    menuLabel: "Buka menu",
    languageLabel: "Bahasa",
    busRouteLabel: "Jalur Bus (Pengalaman)",
    zoomInLabel: "Perbesar",
    zoomOutLabel: "Perkecil",
    resetViewLabel: "Atur ulang tampilan",
    selectedPrefix: "Di:",
    avatarStates: {
      idle: "Diam",
      walking: "Berjalan",
      lifted: "Diangkat",
    },
    districts: {
      hospital: { name: "Rumah Sakit", subtitle: "SIMRS" },
      workshop: { name: "Bengkel", subtitle: "Skill" },
      lab_campus: { name: "Lab & Kampus", subtitle: "Project & Skripsi" },
      city_hall: { name: "Balai Kota", subtitle: "Tentang Saya" },
      office_park: { name: "Kawasan Kantor", subtitle: "HR & Multimedia" },
      post_office: { name: "Kantor Pos", subtitle: "Kontak" },
      gate: { name: "Gerbang Kota", subtitle: "Mulai" },
      parking_area: { name: "Area Parkir", subtitle: "MOC Park" },
      bus_soko: { name: "Soko", subtitle: "Halte 1" },
      bus_wesclic: { name: "Wesclic", subtitle: "Halte 2" },
      bus_merapi: { name: "Merapi", subtitle: "Halte 3" },
      bus_itm: { name: "Indo Tekno Medic", subtitle: "Halte 4" },
    },
  },
};
