"use client";
import React, { useMemo, useState, useEffect } from "react";
import { CircleCheck } from "lucide-react";
import { Label } from "@radix-ui/react-label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useFormSteps } from "@/components/hooks/useFormSteps";
import { Channel, channelMap } from "./ChanelSupport";
import { Companion, CompanionsApiResponse } from "@/types/event";
import { CompanionCard } from "./CompanionCard";
import { toast } from "sonner";
import NoItems from "@/components/icons/NoItems";
import ArrowAccordion from "@/components/icons/ArrowAccordion";
import ButtonForm from "@/components/reusableComponents/Button";
import ApiClient from "@/service/ApiService";
import ResponsiveCompanionModal from "./ResponsiveCompanionModal";
import ButtonStepper from "../ButtonStepper";

interface AdditionalInformationProps {
  eventSupport?: Record<Channel, string>;
  contactInfoToggle?: boolean;
}

const AdditionalInformation = ({
  eventSupport,
  contactInfoToggle,
}: AdditionalInformationProps) => {
  const [openCompanion, setOpenCompanion] = useState(true);
  const [open, setOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<Channel>("phoneNumber");
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingCompanion, setEditingCompanion] = useState<Companion | null>(
    null,
  );
  const [contactInfoSwitch, setContactInfoSwitch] = useState(
    contactInfoToggle ?? false,
  );

  const [supportData, setSupportData] = useState<Record<Channel, string>>(
    eventSupport || {
      phoneNumber: "",
      telegram: "",
      whatsapp: "",
      bale: "",
      eita: "",
    },
  );

  useEffect(() => {
    if (eventSupport) {
      setSupportData({
        phoneNumber: eventSupport.phoneNumber || "",
        telegram: eventSupport.telegram || "",
        whatsapp: eventSupport.whatsapp || "",
        bale: eventSupport.bale || "",
        eita: eventSupport.eita || "",
      });
    }
  }, [eventSupport]);

  const [errors, setErrors] = useState<Record<Channel, string | null>>({
    phoneNumber: null,
    telegram: null,
    whatsapp: null,
    bale: null,
    eita: null,
  });
  const apiClient = useMemo(() => new ApiClient(), []);
  const { id: eventID, next } = useFormSteps({ totalSteps: 5 });

  useEffect(() => {
    if (eventID) {
      fetchCompanions();
    }
    setContactInfoSwitch(contactInfoToggle ?? false);
  }, [eventID, contactInfoToggle]);

  const validatePhone = (value: string) => {
    if (!value) return true;
    const normalized = value.trim();
    const re = /^(?:\+98|0)?9\d{9}$/;
    return re.test(normalized);
  };

  const validateUsernameOnly = (value: string) => {
    if (!value) return true;
    const normalized = value.trim();
    const usernameRe = /^[a-zA-Z][a-zA-Z0-9_]{3,}$/;
    return usernameRe.test(normalized);
  };

  const validateUsernameOrPhone = (value: string) => {
    if (!value) return true;
    const normalized = value.trim();
    const usernameRe = /^[a-zA-Z][a-zA-Z0-9_]{3,}$/;
    const phoneRe = /^(?:\+98|0)?9\d{9}$/;
    return usernameRe.test(normalized) || phoneRe.test(normalized);
  };

  const fetchCompanions = async () => {
    if (!eventID) return;

    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get(
        `/companions?eventID=${eventID}`,
        {},
        {},
        false,
      );
      const data = response?.data as CompanionsApiResponse;
      setCompanions(data?.data.companions || []);
    } catch (err) {
      setError("خطا در دریافت همراهان");
    } finally {
      setLoading(false);
    }
  };

  const createCompanion = async (
    companionData: Omit<Companion, "_id" | "eventID">,
  ) => {
    if (!eventID) {
      setError("آیدی رویداد یافت نشد");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.post("/companions", {
        ...companionData,
        eventID,
      });

      await fetchCompanions();
      setModalOpen(false);
    } catch (err) {
      console.error("Error creating companion:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleModal = () => {
    if (modalOpen) {
      setEditingCompanion(null);
    }
    setModalOpen(!modalOpen);
  };

  const handleEditCompanion = (companion: Companion) => {
    setEditingCompanion(companion);
    setModalOpen(true);
  };

  const updateCompanion = async (
    companionId: string,
    companionData: Omit<Companion, "_id" | "eventID">,
  ) => {
    if (!eventID) {
      setError("رویدادی یافت نشد");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await apiClient.patch(`/companions/${companionId}`, {
        ...companionData,
        eventID,
      });

      await fetchCompanions();
      setModalOpen(false);
      setEditingCompanion(null);
    } catch (err) {
      console.error("Error updating companion:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteCompanion = async (companionId: string) => {
    if (!eventID) {
      setError("رویدادی یافت نشد");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await apiClient.delete(`/companions/${companionId}`);

      await fetchCompanions();
    } catch (err) {
      console.error("Error deleting companion:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSupportData((prev) => ({ ...prev, [selected]: value }));
  };

  const handleInputKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const value = (e.target as HTMLInputElement).value;
    let isValid = true;
    let errorMessage = null;

    if (selected === "phoneNumber") {
      isValid = validatePhone(value);
      errorMessage = isValid ? null : "شماره وارد شده درست نیست";
    } else if (["bale", "eita"].includes(selected)) {
      isValid = validateUsernameOnly(value);
      errorMessage = isValid ? null : "لطفا نام کاربری معتبر وارد کنید";
    } else {
      isValid = validateUsernameOrPhone(value);
      errorMessage = isValid
        ? null
        : "مقدار وارد شده معتبر نیست (نام کاربری یا شماره)";
    }

    setErrors((prev) => ({ ...prev, [selected]: errorMessage }));
  };

  const info = channelMap[selected];

  const handleAddSupport = async () => {
    if (!eventID || loading) return;

    // Validate all fields before submitting
    const newErrors: Record<Channel, string | null> = { ...errors };
    let hasError = false;

    (Object.keys(supportData) as Channel[]).forEach((key) => {
      const value = supportData[key];
      let isValid = true;
      if (key === "phoneNumber") {
        isValid = validatePhone(value);
        if (!isValid && value) {
          newErrors[key] = "شماره وارد شده درست نیست";
          hasError = true;
        }
      } else if (["bale", "eita"].includes(key)) {
        isValid = validateUsernameOnly(value);
        if (!isValid && value) {
          newErrors[key] = "لطفا نام کاربری معتبر وارد کنید";
          hasError = true;
        }
      } else {
        isValid = validateUsernameOrPhone(value);
        if (!isValid && value) {
          newErrors[key] = "مقدار وارد شده معتبر نیست";
          hasError = true;
        }
      }
    });

    setErrors(newErrors);

    if (hasError) {
      toast.error("لطفا اطلاعات را به درستی وارد کنید");
      return;
    }

    const isSupportChanged = (Object.keys(supportData) as Channel[]).some(
      (key) => (supportData[key] || "") !== (eventSupport?.[key] || ""),
    );

    if (!isSupportChanged) {
      next();
      return;
    }

    try {
      setLoading(true);
      await apiClient.patch(`/events/${eventID}`, {
        support: supportData,
      });
      next();
    } catch (err) {
      console.error("Error saving support:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDrawerSubmit = async (data: any) => {
    if (editingCompanion) {
      await updateCompanion(editingCompanion._id, data);
    } else {
      await createCompanion(data);
    }
  };

  const updateContactInfoBySwitch = async (checked: boolean) => {
    if (!eventID) return;
    try {
      setContactInfoSwitch(checked);
      await apiClient.patch(`/events/${eventID}`, {
        showContactInfo: checked,
      });
    } catch (err) {
      console.error("Error updating contact info by switch:", err);
      setContactInfoSwitch((prev) => !prev);
    }
  };

  return (
    <>
      <div className="p-8 pt-0">
        {/* companion */}
        <div
          className="flex cursor-pointer"
          onClick={() => setOpenCompanion(!openCompanion)}
        >
          <button className="w-full items-center justify-between text-lg font-semibold text-right mb-2">
            همراهان
          </button>
          <ArrowAccordion
            className={`transition-transform duration-300 size-6 ${openCompanion ? "rotate-180" : ""}`}
          />
        </div>
        <hr />
        <div className="mb-12">
          <div
            className={`transition-all duration-300 ${
              openCompanion ? "opacity-100" : "h-0 opacity-0"
            }`}
          >
            {loading && (
              <div className="w-full flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0FA3B3]" />
              </div>
            )}
            {!loading && error && (
              <div className="w-full text-center py-4 text-red-500 text-sm">
                {error}
              </div>
            )}
            {!loading && !error && companions.length === 0 && (
              <div
                className={`${openCompanion ? "block" : "hidden"} w-full flex flex-col items-center gap-6 pt-12 pb-[100px]`}
              >
                <div className="block lg:hidden">
                  <NoItems Wsize={80} Hsize={80} />
                </div>
                <div className="hidden lg:block">
                  <NoItems />
                </div>
                <p className="text-content-Primary text-base font-medium">
                  هنوز همراهی ایجاد نکرده‌اید.
                </p>
                <ButtonForm
                  className="flex items-center gap-2"
                  onClick={() => setModalOpen(true)}
                >
                  <span className="text-xl font-light mt-0.5">+</span>
                  <p className="text-lg">ایجاد همراه</p>
                </ButtonForm>
              </div>
            )}
            {!loading && !error && companions.length > 0 && (
              <div className="w-full flex flex-col pt-6">
                {/* Desktop View */}
                <div className="hidden lg:grid grid-cols-1 gap-4 mb-6">
                  {companions.map((companion) => (
                    <CompanionCard
                      key={companion._id}
                      companion={companion}
                      onEdit={handleEditCompanion}
                      onDelete={deleteCompanion}
                      disabled={loading}
                    />
                  ))}
                </div>

                {/* Mobile Add Button */}
                <div className="block lg:hidden">
                  <ButtonForm
                    className="w-full flex justify-center items-center gap-2 mx-auto"
                    onClick={() => setModalOpen(true)}
                  >
                    <span className="text-xl font-light mt-0.5">+</span>
                    <p className="text-lg">ایجاد همراه</p>
                  </ButtonForm>
                </div>

                <div className="border mb-6 mt-4 border-dashed" />

                {/* Desktop Add Button */}
                <div className="mr-auto hidden lg:block">
                  <ButtonForm
                    className="flex items-center gap-2 mx-auto"
                    onClick={() => setModalOpen(true)}
                  >
                    <span className="text-xl font-light mt-0.5">+</span>
                    <p className="text-lg">ایجاد همراه</p>
                  </ButtonForm>
                </div>

                {/* Mobile View */}
                <div
                  className={`${openCompanion ? "" : "hidden"} lg:hidden grid grid-cols-1 gap-4 mb-6`}
                >
                  {companions.map((companion) => (
                    <CompanionCard
                      key={companion._id}
                      companion={companion}
                      onEdit={handleEditCompanion}
                      onDelete={deleteCompanion}
                      disabled={loading}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Create companion */}
          {modalOpen ? (
            <ResponsiveCompanionModal
              isOpen={modalOpen}
              onClose={toggleModal}
              onSubmit={handleDrawerSubmit}
              editingCompanion={editingCompanion}
              loading={loading}
            />
          ) : null}
        </div>

        {/* support */}
        <div className="relative z-20">
          <div
            className="flex mt-12 cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <button className="flex w-full items-center justify-between text-lg font-semibold text-right mb-2">
              پشتیبانی رویداد
            </button>
            <ArrowAccordion
              className={`transition-transform duration-300 size-6 ${open ? "rotate-180" : ""}`}
            />
          </div>

          <hr />

          <div
            className={`transition-all duration-300 overflow-hidden mt-4 ${
              open ? "max-h-[400px] opacity-100" : "h-0 opacity-0"
            }`}
          >
            <div className="flex gap-2 flex-wrap mt-2 mr-0.5">
              {(
                [
                  "phoneNumber",
                  "whatsapp",
                  "telegram",
                  "eita",
                  "bale",
                ] as Channel[]
              ).map((ch) => {
                const { icon, label } = channelMap[ch];
                const isActive = selected === ch;
                const hasValue = !!supportData[ch]?.trim();
                return (
                  <button
                    key={ch}
                    onClick={() => setSelected(ch)}
                    className={`
                    relative flex items-center justify-center gap-2 h-8 border rounded-lg transition-all
                    ${isActive ? "w-24 border-[#0FA3B3] bg-[#DAF2F1] text-[#0FA3B3]" : "w-8 border-[#BFBFBF] text-[#0FA3B3]"}
                    ${errors[ch] ? "border-red-500 bg-red-50 text-red-500" : ""}
                    `}
                  >
                    {isActive ? <>{icon}</> : <>{icon}</>}
                    {isActive && <span className="text-xs">{label}</span>}
                    {hasValue && !isActive && !errors[ch] && (
                      <CircleCheck
                        size={14}
                        className="absolute -top-1 -right-1 text-white bg-[#0FA3B3] rounded-full"
                      />
                    )}
                    {errors[ch] && !isActive && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-8 z-10">
              <span className="block mb-2">{channelMap[selected].title}</span>
              <Input
                className={`w-[343px] mt-2 placeholder:text-[#BFBFBF] rounded-lg ${errors[selected] ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                placeholder={channelMap[selected].placeholder}
                value={supportData[selected]}
                onChange={handleInputChange}
                onKeyUp={handleInputKeyUp}
                maxLength={selected === "phoneNumber" ? 11 : 50}
              />
              {errors[selected] && (
                <p className="mt-2 text-sm text-red-500">{errors[selected]}</p>
              )}
              <div className="flex items-center gap-2 mt-4">
                <Switch
                  id="support-info-toggle"
                  checked={contactInfoSwitch}
                  onCheckedChange={updateContactInfoBySwitch}
                />
                <Label
                  htmlFor="support-info-toggle"
                  className="text-sm text-muted-foreground"
                >
                  نمایش اطلاعات پشتیبانی به کاربران قبل از خرید رویداد
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ButtonStepper nextClick={handleAddSupport} />
    </>
  );
};

export default AdditionalInformation;
