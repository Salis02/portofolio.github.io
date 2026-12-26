import type { Metadata } from "next";
import { CityMapPrototype } from "@/components/map/CityMapPrototype";

export const metadata: Metadata = {
  title: "Salis Nizar Qomaruzaman — Peta Kota Karier",
  description:
    "Portofolio peta kota interaktif milik Salis Nizar Qomaruzaman, Fullstack Engineer.",
};

export default function IndonesianHomePage() {
  return <CityMapPrototype locale="id" />;
}
