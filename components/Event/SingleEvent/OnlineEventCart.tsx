import React from "react";

import Aparat from "@/components/icons/Platform/Aparat";
import Gharar from "@/components/icons/Platform/Gharar";
import Hanil from "@/components/icons/Platform/Hanil";
import Meet from "@/components/icons/Platform/Meet";
import Skyroom from "@/components/icons/Platform/Skyroom";

type PlatformKey = "skyroom" | "meet" | "hanil" | "aparat" | "gharar";

function normalizePlatformText(value: string | undefined | null) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");
}

function detectPlatformKey(
  hostingPlatform: string | undefined | null,
): PlatformKey {
  const raw = normalizePlatformText(hostingPlatform);

  // English keys
  if (raw.includes("skyroom")) return "skyroom";
  if (raw.includes("googlemeet") || raw.includes("meet")) return "meet";
  if (raw.includes("hanil")) return "hanil";
  if (raw.includes("aparat")) return "aparat";
  if (raw.includes("gharar")) return "gharar";

  // Persian common labels
  if (raw.includes("اسکای") || raw.includes("اسکایروم")) return "skyroom";
  if (raw.includes("گوگل") || raw.includes("میت") || raw.includes("گوگل‌میت"))
    return "meet";
  if (raw.includes("هانیل")) return "hanil";
  if (raw.includes("آپارات") || raw.includes("اپارات")) return "aparat";
  if (raw.includes("قرار")) return "gharar";

  return "skyroom";
}

const PLATFORM_ICON: Record<PlatformKey, React.ReactNode> = {
  skyroom: <Skyroom />,
  meet: <Meet />,
  hanil: <Hanil />,
  aparat: <Aparat />,
  gharar: <Gharar />,
};

const PLATFORM_LABEL_FA: Record<PlatformKey, string> = {
  skyroom: "اسکای روم",
  hanil: "هانیل",
  meet: "گوگل میت",
  aparat: "آپارات",
  gharar: "قرار",
};

const OnlineEventCart = ({ title }: { title?: string }) => {
  const platformKey = detectPlatformKey(title);
  return (
    <div>
      <div className="flex gap-2 items-center">
        <span className="w-8 h-8 shrink-0 [&>svg]:w-8 [&>svg]:h-8">
          {PLATFORM_ICON[platformKey]}
        </span>
        <span className="text-[16px] font-normal">
          {PLATFORM_LABEL_FA[platformKey]}
        </span>
      </div>
    </div>
  );
};

export default OnlineEventCart;
