"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useForm } from "react-hook-form";
import Modal from "@/components/reusableComponents/Modal";
import ButtonForm from "@/components/reusableComponents/Button";
import persian from "react-date-object/calendars/persian";
import DateObject from "react-date-object";
import ApiClient from "@/service/ApiService";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import SessionList from "./SessionList";
import Plus from "@/components/icons/Events/Plus";
import { EventSession } from "@/types/event";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";
import { ProvincesT, Province } from "@/types/Provinces";
import { CitiesT } from "@/types/Cities";
import { City } from "@/types/User";
import SessionForm from "./SessionParts/SessionForm";
import SessionTypeSelector from "./SessionParts/SessionTypeSelector";
import AddAddressModal from "./SessionParts/AddAddressModal";
import MobileSessionModal from "./SessionParts/MobileSessionModal";
import { EventAddress, SessionData } from "./SessionParts/types";
import ButtonStepper from "./ButtonStepper";
import { LatLngTuple } from "@/types/geo";

const apiClient = new ApiClient();
const SESSION_FORM_ID = "session-form";
const ADD_ADDRESS_FORM_ID = "add-address-form";

function StepSessions() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const mode = searchParams.get("mode");
  const step = Number(searchParams.get("step")) || 2;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [sessionsCount, setSessionsCount] = useState(0);
  const [editingSession, setEditingSession] = useState<EventSession | null>(
    null,
  );
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [provinces, setProvinces] = useState<Province[]>();
  const [cities, setCities] = useState<City[]>();
  const [province, setProvince] = useState<string>();
  const [city, setCity] = useState<string>();
  const [location, setLocation] = useState<LatLngTuple | null>(null);
  const [addresses, setAddresses] = useState<EventAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<
    string | undefined
  >();
  const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [newProvince, setNewProvince] = useState<string>();
  const [newCity, setNewCity] = useState<string>();
  const [newCities, setNewCities] = useState<City[]>();
  const [newLocation, setNewLocation] = useState<LatLngTuple | null>(null);
  const [newLocationTitle, setNewLocationTitle] = useState<string>("");
  const [newLocationDetails, setNewLocationDetails] = useState<string>("");
  const [sessionType, setSessionType] = useState<"inPerson" | "online">(
    "inPerson",
  );
  const isDesktop = useIsDesktop();
  const { control, watch, setValue, reset, handleSubmit } =
    useForm<SessionData>({
      defaultValues: {
        title: "",
        description: "",
        startDate: null,
        startTime: "",
        endTime: "",
        platformTitle: "",
        platformLink: "",
      },
    });

  // رفرش یک‌بار هنگام mount برای sync شدن Redux store با داده‌های API
  useEffect(() => {
    const hasRefreshed = sessionStorage.getItem(
      `step-sessions-refreshed-${id}`,
    );
    if (!hasRefreshed && id) {
      sessionStorage.setItem(`step-sessions-refreshed-${id}`, "1");
      window.location.reload();
    }
  }, [id]);

  const holdingType = useMemo(() => {
    if (mode === "combined") return sessionType;
    if (mode === "online") return "online";
    return "inPerson";
  }, [mode, sessionType]);

  const isInPersonMode = holdingType === "inPerson";
  const shouldLoadInPersonData = isModalOpen && isInPersonMode;

  const resetSessionForm = useCallback(() => {
    reset();
    setValue("startDate", null);
    setEditingSession(null);
    setShowAddressForm(false);

    setProvince(undefined);
    setCity(undefined);
    setLocation(null);
    if (mode === "combined") {
      setSessionType("inPerson");
    }
  }, [
    mode,
    reset,
    setValue,
    setEditingSession,
    setShowAddressForm,
    setProvince,
    setCity,
    setLocation,
    setSessionType,
  ]);

  useEffect(() => {
    if (isModalOpen) {
      if (editingSession) {
        setValue("title", editingSession.title || "");
        setValue("description", editingSession.description || "");
        setValue("platformTitle", editingSession.platformTitle || "");
        setValue("platformLink", editingSession.platformLink || "");

        // Extract date and time from Unix timestamp for startTime
        if (editingSession.startTime) {
          const timestampMs =
            editingSession.startTime.toString().length > 10
              ? editingSession.startTime
              : editingSession.startTime * 1000;
          const date = new Date(timestampMs);
          setValue("startDate", new DateObject({ date, calendar: persian }));

          // Extract time for startTime
          const timeDate = new Date();
          timeDate.setHours(date.getHours(), date.getMinutes(), 0);
          const startTimeObj = new DateObject({ date: timeDate });
          setValue("startTime", startTimeObj.format("HH:mm"));
        }

        // Extract time from Unix timestamp for endTime
        if (editingSession.endTime) {
          const timestampMs =
            editingSession.endTime.toString().length > 10
              ? editingSession.endTime
              : editingSession.endTime * 1000;
          const date = new Date(timestampMs);
          const timeDate = new Date();
          timeDate.setHours(date.getHours(), date.getMinutes(), 0);
          const endTimeObj = new DateObject({ date: timeDate });
          setValue("endTime", endTimeObj.format("HH:mm"));
        }

        // Set session type based on editing session
        if (mode === "combined") {
          setSessionType(editingSession.holdingType || "inPerson");
        }
      } else {
        resetSessionForm();
      }
    }
  }, [
    editingSession,
    isModalOpen,
    resetSessionForm,
    setValue,
    mode,
    setSessionType,
  ]);

  const handleEdit = (session: EventSession) => {
    setEditingSession(session);
    setIsModalOpen(true);
  };

  // Fetch provinces and default cities when address form is needed
  useEffect(() => {
    if (!shouldLoadInPersonData) return;
    const fetchStaticData = async () => {
      try {
        const [provincesRes, citiesRes] = await Promise.all([
          apiClient.get<ProvincesT>("provinces"),
          apiClient.get<CitiesT>("cities"),
        ]);
        setProvinces(provincesRes?.data?.data?.provinces);
        setCities(citiesRes?.data?.data?.cities);
      } catch {
        // silent, toast on submit if needed
      }
    };
    fetchStaticData();
  }, [shouldLoadInPersonData]);

  // Fetch event addresses when needed
  useEffect(() => {
    if (!shouldLoadInPersonData || !id) return;
    const fetchEvent = async () => {
      try {
        const res = await apiClient.get<any>(`events/${id}`);
        const event = res?.data?.data?.event as any;
        const addrs = (event?.address || []) as Array<any>;
        // sort: mainAddress first
        addrs.sort(
          (a, b) => (b?.mainAddress ? 1 : 0) - (a?.mainAddress ? 1 : 0),
        );
        // ensure main first (true should come first)
        addrs.sort((a, b) =>
          a?.mainAddress === b?.mainAddress ? 0 : a?.mainAddress ? -1 : 1,
        );
        setAddresses(addrs);
        const main = addrs.find((a) => a?.mainAddress) || addrs[0];
        if (main) {
          setSelectedAddressId(main?._id);
          // Map province name to province id if available
          const provinceId = provinces?.find(
            (p) => p.nameFa === main.province,
          )?._id;
          if (provinceId) setProvince(provinceId);
          setCity(main.city || "");
          setValue("locationTitle", main.locationTitle || "");
          setValue("locationDetails", main.detail || "");
          setLocation(
            main.lat != null && main.long != null
              ? [main.lat, main.long]
              : null,
          );
        }
      } catch {
        // silent
      }
    };
    fetchEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldLoadInPersonData, id, provinces]);

  // Fetch cities for new address modal when newProvince changes
  useEffect(() => {
    if (!isAddAddressOpen || !newProvince) return;
    const fetchCities = async () => {
      try {
        const citiesRes = await apiClient.get<CitiesT>(
          `cities${newProvince ? `?provinceID=${provinces?.find((p) => p._id === newProvince)?._id}` : ""}`,
        );
        setNewCities(citiesRes?.data?.data?.cities);
      } catch {
        // silent
      }
    };
    fetchCities();
  }, [isAddAddressOpen, newProvince, provinces]);

  const handleSaveNewAddress = async () => {
    if (!id) {
      toast.error("شناسه رویداد نامعتبر است");
      return;
    }
    if (
      !newProvince ||
      !newCity ||
      !newLocationTitle ||
      !newLocationDetails ||
      !newLocation
    ) {
      toast.error("تمام فیلدهای آدرس باید تکمیل شوند");
      return;
    }
    setIsSavingAddress(true);
    try {
      const provinceName =
        provinces?.find((p) => p._id === newProvince)?.nameFa || "";
      const lat = Array.isArray(newLocation)
        ? newLocation[0]
        : ((newLocation as any)?.lat ?? 0);
      const long = Array.isArray(newLocation)
        ? newLocation[1]
        : ((newLocation as any)?.lng ?? 0);
      const newAddr = {
        clientId: `client-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        province: provinceName,
        city: newCity,
        locationTitle: newLocationTitle,
        detail: newLocationDetails,
        lat,
        long,
        mainAddress: false,
      };
      const updatedAddresses = [...addresses, newAddr];
      // Optimistic UI update so the user sees the new address immediately
      setAddresses(updatedAddresses);
      setSelectedAddressId(newAddr.clientId);
      const payloadAddresses = updatedAddresses.map((a) => ({
        province: a.province || "",
        city: a.city || "",
        locationTitle: a.locationTitle || "",
        detail: a.detail || "",
        lat: a.lat ?? 0,
        long: a.long ?? 0,
        mainAddress: !!(a as any)?.mainAddress,
      }));
      const response = await apiClient.patch<any, any>(`events/${id}`, {
        address: payloadAddresses,
        step,
      });
      if (
        response &&
        (response.status === 200 ||
          response.status === 201 ||
          response.data?.status === "success")
      ) {
        // refetch to get IDs
        try {
          const res = await apiClient.get<any>(`events/${id}`);
          const event = res?.data?.data?.event as any;
          const addrs = (event?.address || []) as Array<any>;
          addrs.sort((a, b) =>
            a?.mainAddress === b?.mainAddress ? 0 : a?.mainAddress ? -1 : 1,
          );
          // If backend returns stale/old data, don't regress the UI
          const shouldKeepOptimistic =
            Array.isArray(addrs) &&
            Array.isArray(updatedAddresses) &&
            addrs.length < updatedAddresses.length;
          setAddresses(shouldKeepOptimistic ? updatedAddresses : addrs);
          const last = addrs.find(
            (a) =>
              a.locationTitle === newAddr.locationTitle &&
              a.city === newAddr.city &&
              a.detail === newAddr.detail &&
              a.lat === newAddr.lat &&
              a.long === newAddr.long,
          );
          if (last?._id) setSelectedAddressId(last._id);
        } catch {
          setAddresses(updatedAddresses);
        }
        toast.success("آدرس با موفقیت اضافه شد");
        handleAddAddressOpenChange(false);
      }
    } catch (e: any) {
      toast.error(e?.message || "خطا در ذخیره آدرس");
    } finally {
      setIsSavingAddress(false);
    }
  };

  // Fetch cities when province changes
  useEffect(() => {
    if (!shouldLoadInPersonData || !province) return;
    const fetchCities = async () => {
      try {
        const citiesRes = await apiClient.get<CitiesT>(
          `cities${province ? `?provinceID=${provinces?.find((p) => p._id === province)?._id}` : ""}`,
        );
        setCities(citiesRes?.data?.data?.cities);
      } catch {
        // silent
      }
    };
    fetchCities();
  }, [province, shouldLoadInPersonData, provinces]);

  const formatTimeValue = (value: unknown) => {
    if (!value) return "";

    if (value instanceof DateObject) {
      return value.format("HH:mm");
    }

    if (value instanceof Date) {
      return new DateObject({ date: value }).format("HH:mm");
    }

    if (
      typeof value === "object" &&
      value !== null &&
      "format" in value &&
      typeof (value as { format: (pattern?: string) => string }).format ===
        "function"
    ) {
      return (value as { format: (pattern?: string) => string }).format(
        "HH:mm",
      );
    }

    if (typeof value === "number") {
      const timestamp = value.toString().length === 10 ? value * 1000 : value;
      return new DateObject({ date: new Date(timestamp) }).format("HH:mm");
    }

    if (typeof value === "string") {
      const trimmed = value.trim();

      if (/^\d{13}$/.test(trimmed)) {
        return new DateObject({
          date: new Date(Number(trimmed)),
        }).format("HH:mm");
      }

      if (/^\d{1,2}:\d{2}$/.test(trimmed)) {
        return trimmed;
      }
    }

    return "";
  };

  const onSubmit = async (data: SessionData) => {
    if (!id) {
      toast.error("خطا: شناسه رویداد یافت نشد");
      return;
    }

    if (!data.title || data.title.trim() === "") {
      toast.error("عنوان جلسه الزامی است");
      return;
    }

    if (!data.startDate) {
      toast.error("لطفا تاریخ جلسه را انتخاب کنید");
      return;
    }

    const formattedStartTime = formatTimeValue(data.startTime);
    if (!formattedStartTime) {
      toast.error("ساعت شروع الزامی است");
      return;
    }

    const formattedEndTime = formatTimeValue(data.endTime);
    if (!formattedEndTime) {
      toast.error("ساعت پایان الزامی است");
      return;
    }

    // In-person validations (either select an existing address or complete the new address form)
    if (holdingType === "inPerson") {
      const hasSelectedExisting = !!selectedAddressId;
      if (!hasSelectedExisting) {
        if (!showAddressForm) {
          toast.error("یک آدرس انتخاب کنید یا آدرس جدید اضافه کنید");
          return;
        }
        const lt = watch("locationTitle");
        const ld = watch("locationDetails");
        if (!province || !city || !lt || !ld || !location) {
          toast.error(
            "اطلاعات مکان (استان، شهر، عنوان، آدرس و موقعیت) الزامی است",
          );
          return;
        }
      }
    }

    setIsSubmitting(true);

    try {
      // Combine date and time into Unix timestamp for startTime
      let startTimeUnix = 0;
      if (data.startDate && formattedStartTime) {
        const [hours, minutes] = formattedStartTime.split(":").map(Number);
        const date = data.startDate.toDate();
        date.setHours(hours || 0, minutes || 0, 0, 0);
        const dateWithStartTime = new DateObject({ date, calendar: persian });
        startTimeUnix = dateWithStartTime.unix;
      }

      // Combine date and time into Unix timestamp for endTime
      let endTimeUnix = 0;
      if (data.startDate && formattedEndTime) {
        const [hours, minutes] = formattedEndTime.split(":").map(Number);
        const date = data.startDate.toDate();
        date.setHours(hours || 0, minutes || 0, 0, 0);
        const dateWithEndTime = new DateObject({ date, calendar: persian });
        endTimeUnix = dateWithEndTime.unix;
      }

      const sessionData = {
        holdingType: holdingType,
        title: data.title,
        startTime: startTimeUnix,
        endTime: endTimeUnix,
        eventID: id,
        description: data.description,
        ...(holdingType === "online" && {
          platformTitle: data.platformTitle,
          platformLink: data.platformLink,
        }),
        ...(holdingType === "inPerson" && {
          address: (() => {
            if (selectedAddressId) {
              const selected = addresses.find((a) => {
                const value =
                  a._id ||
                  a.clientId ||
                  `${a.locationTitle || "بدون عنوان"}-${a.city || ""}-${a.province || ""}-${a.lat ?? "0"}-${a.long ?? "0"}`;
                return value === selectedAddressId;
              });
              if (selected) {
                return {
                  province: selected.province || "",
                  city: selected.city || "",
                  locationTitle: selected.locationTitle || "",
                  detail: selected.detail || "",
                  lat: selected.lat ?? 0,
                  long: selected.long ?? 0,
                };
              }
            }
            return {
              province:
                provinces?.find((p) => p._id === province)?.nameFa || "",
              city: city || "",
              locationTitle: watch("locationTitle") || "",
              detail: watch("locationDetails") || "",
              lat: Array.isArray(location)
                ? location[0]
                : ((location as any)?.lat ?? 0),
              long: Array.isArray(location)
                ? location[1]
                : ((location as any)?.lng ?? 0),
            };
          })(),
        }),
      };

      if (editingSession) {
        const response = await apiClient.patch<
          { status?: string; data?: any },
          typeof sessionData
        >(`sessions/${editingSession._id}`, sessionData);

        if (
          response &&
          (response.status === 200 ||
            response.status === 201 ||
            response.data?.status === "success")
        ) {
          toast.success("جلسه با موفقیت به‌روزرسانی شد");
          resetSessionForm();
          setIsModalOpen(false);
          setRefreshKey((prev) => prev + 1);
        }
      } else {
        const response = await apiClient.post<
          { status?: string; data?: any },
          typeof sessionData
        >("sessions", sessionData);

        if (
          response &&
          (response.status === 200 ||
            response.status === 201 ||
            response.data?.status === "success")
        ) {
          toast.success("جلسه با موفقیت اضافه شد");
          resetSessionForm();
          setIsModalOpen(false);
          setRefreshKey((prev) => prev + 1);
        }
      }
    } catch (error: any) {
      // ApiService already surfaces the API message via toast.error.
    } finally {
      setIsSubmitting(false);
    }
  };

  const platformOptions = [
    "قرار",
    "اسکای‌روم",
    "Google Meet",
    "آپارات",
    "هانیل",
    "سایر پلتفرم ها",
  ];

  const handleSessionTypeChange = useCallback(
    (value: "inPerson" | "online") => {
      setSessionType(value);
      setShowAddressForm(false);
    },
    [setSessionType, setShowAddressForm],
  );

  const handleSelectAddress = useCallback(
    (value: string, selected: EventAddress) => {
      setSelectedAddressId(value);
      const provinceId = provinces?.find(
        (p) => p.nameFa === selected.province,
      )?._id;
      if (provinceId) setProvince(provinceId);
      setCity(selected.city || "");
      setValue("locationTitle", selected.locationTitle || "");
      setValue("locationDetails", selected.detail || "");
      setLocation(
        selected.lat != null && selected.long != null
          ? [selected.lat, selected.long]
          : null,
      );
    },
    [provinces, setProvince, setCity, setValue, setLocation],
  );

  const sessionTypeSelector = useMemo(
    () => (
      <SessionTypeSelector
        mode={mode}
        sessionType={sessionType}
        onChange={handleSessionTypeChange}
      />
    ),
    [mode, sessionType, handleSessionTypeChange],
  );

  const sessionForm = (
    <SessionForm
      formId={SESSION_FORM_ID}
      control={control}
      onSubmit={handleSubmit(onSubmit)}
      editingSession={editingSession}
      formatTimeValue={formatTimeValue}
      holdingType={holdingType}
      platformOptions={platformOptions}
      platformTitle={watch("platformTitle") || ""}
      onPlatformTitleChange={(value) => setValue("platformTitle", value)}
      addresses={addresses}
      selectedAddressId={selectedAddressId}
      onSelectAddress={handleSelectAddress}
      onAddAddress={() => setIsAddAddressOpen(true)}
    />
  );

  const resetNewAddressForm = useCallback(() => {
    setNewProvince(undefined);
    setNewCity(undefined);
    setNewCities(undefined);
    setNewLocation(null);
    setNewLocationTitle("");
    setNewLocationDetails("");
  }, []);

  const handleAddAddressOpenChange = useCallback(
    (open: boolean) => {
      setIsAddAddressOpen(open);
      if (!open) {
        resetNewAddressForm();
      }
    },
    [resetNewAddressForm],
  );

  const handleClose = () => {
    resetSessionForm();
    setIsModalOpen(false);
  };

  if (!isDesktop && isModalOpen) {
    return (
      <>
        <MobileSessionModal
          open={isModalOpen}
          title={editingSession ? "ویرایش جلسه" : "ایجاد جلسه"}
          onClose={handleClose}
          sessionTypeSelector={sessionTypeSelector}
          formId={SESSION_FORM_ID}
          isSubmitting={isSubmitting}
          onSubmit={() => handleSubmit(onSubmit)()}
        >
          {sessionForm}
        </MobileSessionModal>
        <AddAddressModal
          open={isAddAddressOpen}
          onOpenChange={handleAddAddressOpenChange}
          onCancel={() => handleAddAddressOpenChange(false)}
          provinces={provinces}
          cities={cities}
          newProvince={newProvince}
          onProvinceChange={setNewProvince}
          newCity={newCity}
          onCityChange={setNewCity}
          newCities={newCities}
          newLocation={newLocation}
          onLocationChange={setNewLocation}
          newLocationTitle={newLocationTitle}
          onLocationTitleChange={setNewLocationTitle}
          newLocationDetails={newLocationDetails}
          onLocationDetailsChange={setNewLocationDetails}
          onSubmit={handleSaveNewAddress}
          isSaving={isSavingAddress}
          formId={ADD_ADDRESS_FORM_ID}
          closeOnInteractOutside={!isDesktop}
        />
      </>
    );
  }

  return (
    <>
      <div>
        {!isDesktop && sessionsCount > 0 && (
          <div className=" pb-6 flex  border-b border-dashed mx-4 border-border-Primary">
            <ButtonForm
              icon={<Plus />}
              type="primary"
              text="ایجاد جلسه"
              onClick={() => {
                setEditingSession(null);
                setIsModalOpen(true);
              }}
              className="w-full flex items-center justify-center gap-1.5 !p-2.5 !text-lg"
            />
          </div>
        )}
        {id && (
          <SessionList
            key={refreshKey}
            eventID={id}
            onEdit={handleEdit}
            onSessionDeleted={() => setRefreshKey((prev) => prev + 1)}
            onCreate={() => {
              setEditingSession(null);
              setIsModalOpen(true);
            }}
            onSessionsLoaded={(count) => setSessionsCount(count)}
          />
        )}

        <Modal
          open={isDesktop && isModalOpen}
          closeOnInteractOutside={false}
          onOpenChange={(open) => {
            if (isDesktop) {
              setIsModalOpen(open);
              if (!open) {
                resetSessionForm();
              }
            }
          }}
          mode="createEvent"
          title={editingSession ? "ویرایش جلسه" : "ایجاد جلسه"}
          width="2xl"
          className=" max-h-[95vh] overflow-y-auto"
          disableContentGap={mode === "combined"}
          formId={SESSION_FORM_ID}
          onCancel={handleClose}
          isSubmitting={isSubmitting}
          headerContent={
            mode === "combined" ? (
              <div className="-mx-6">{sessionTypeSelector}</div>
            ) : (
              ""
            )
          }
        >
          {sessionForm}
        </Modal>

        <AddAddressModal
          open={isAddAddressOpen}
          onOpenChange={handleAddAddressOpenChange}
          onCancel={() => handleAddAddressOpenChange(false)}
          provinces={provinces}
          cities={cities}
          newProvince={newProvince}
          onProvinceChange={setNewProvince}
          newCity={newCity}
          onCityChange={setNewCity}
          newCities={newCities}
          newLocation={newLocation}
          onLocationChange={setNewLocation}
          newLocationTitle={newLocationTitle}
          onLocationTitleChange={setNewLocationTitle}
          newLocationDetails={newLocationDetails}
          onLocationDetailsChange={setNewLocationDetails}
          onSubmit={handleSaveNewAddress}
          isSaving={isSavingAddress}
          formId={ADD_ADDRESS_FORM_ID}
          closeOnInteractOutside={!isDesktop}
        />

        {isDesktop && sessionsCount > 0 && (
          <div className=" m-6 mb-14  flex justify-end border-t border-dashed border-border-Primary pt-6 ">
            <ButtonForm
              icon={<Plus />}
              type="primary"
              text="ایجاد جلسه"
              onClick={() => {
                setEditingSession(null);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-1.5 !p-2 !px-3.5 !text-lg"
            />
          </div>
        )}
      </div>
      <ButtonStepper disabledNext={sessionsCount === 0} />
    </>
  );
}

export default StepSessions;
