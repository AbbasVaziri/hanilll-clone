import React, { useState, ChangeEvent, FormEvent } from "react";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import { Metadata } from "next";
import { useRouter } from "next/navigation";
import PhoneVerificationModal from "@/components/Auth/PhoneVerificationModal";
import ArrowRight from "@/components/icons/ArrowRight";

// Local imports
import { UserData } from "./types/user";
import { useUserProfile } from "./hooks/useUserProfile";
import { validateForm } from "./constants/validationRules";
import ProfileImage from "./components/ProfileImage";
import BasicInfoFields from "./components/BasicInfoFields";
import LocationSelectors from "./components/LocationSelectors";
import PersonalInfoFields from "./components/PersonalInfoFields";

export const metadata: Metadata = {
  title: "ویرایش پروفایل یادگیری | هانیل",
  description: "ثبت‌‌نام به عنوان مربی در پلتفرم هانیل",
};

const UserAccount = () => {
  const [birthDate, setBirthDate] = useState<DateObject | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const router = useRouter();

  const {
    userData,
    setUserData,
    loading,
    isSaving,
    saveError,
    saveSuccess,
    updateUserProfile,
    handleVerificationSuccess,
  } = useUserProfile();

  // Set birth date when user data is loaded
  React.useEffect(() => {
    if (userData.dateOfBirth) {
      const date = new DateObject({
        date: new Date(userData.dateOfBirth),
        calendar: persian,
      });
      setBirthDate(date);
    }
  }, [userData.dateOfBirth]);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDateChange = (date: DateObject) => {
    setBirthDate(date);
    if (date) {
      const timestamp = date.toDate().getTime();
      setUserData((prevData) => ({
        ...prevData,
        dateOfBirth: timestamp,
      }));
    }
  };

  const handleProvinceChange = (provinceId: string) => {
    setUserData((prev) => ({
      ...prev,
      province: provinceId,
      city: "",
    }));
  };

  const handleCityChange = (cityId: string) => {
    setUserData((prev) => ({
      ...prev,
      city: cityId,
    }));
  };

  const handleGenderChange = (gender: "" | 0 | 1) => {
    setUserData((prev) => ({
      ...prev,
      gender,
    }));
  };

  const handleMaritalStatusChange = (maritalStatus: "" | 0 | 1) => {
    setUserData((prev) => ({
      ...prev,
      maritalStatus,
    }));
  };

  const handleImageChange = (imageUrl: string) => {
    setUserData((prevData) => ({
      ...prevData,
      imageUrl,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validate form
    const validationError = validateForm(userData);
    if (validationError) {
      return;
    }

    await updateUserProfile(userData);
  };

  // Handle identity verification
  const handleIdentityVerification = () => {
    setShowAuthModal(true);
  };

  const onVerificationSuccess = async (token: string) => {
    await handleVerificationSuccess();
    setShowAuthModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <PhoneVerificationModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={onVerificationSuccess}
        initialPhone={userData.phoneNumber}
      />
      <div className="container mx-auto pb-6">
        <div className="flex justify-start items-center gap-2 p-4 lg:hidden">
          <button
            onClick={() => router.push("/dashboard/student")}
            className="cursor-pointer"
          >
            <ArrowRight />
          </button>
          <p className="text-sm font-medium">ویرایش پروفایل کاربری</p>
        </div>

        <div className="w-full mx-auto bg-white rounded-4xl shadow-md p-6 flex justify-center">
          <div className="flex flex-col center w-130">
            <ProfileImage
              imageUrl={userData.imageUrl}
              onImageChange={handleImageChange}
            />

            <div className="w-full">
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div className="flex flex-col space-y-6">
                    <BasicInfoFields
                      phoneNumber={userData.phoneNumber}
                      name={userData.name}
                      lastName={userData.lastName}
                      email={userData.email}
                      nationalCode={userData.nationalCode}
                      birthDate={birthDate}
                      onInputChange={handleInputChange}
                      onDateChange={handleDateChange}
                      onIdentityVerification={handleIdentityVerification}
                    />

                    <LocationSelectors
                      provinceValue={userData.province}
                      cityValue={userData.city}
                      onProvinceChange={handleProvinceChange}
                      onCityChange={handleCityChange}
                    />

                    <PersonalInfoFields
                      education={userData.education}
                      gender={userData.gender}
                      maritalStatus={userData.maritalStatus}
                      numberOfChildren={userData.numberOfChildren}
                      referrerIdentificationCode={
                        userData.referrerIdentificationCode
                      }
                      onInputChange={handleInputChange}
                      onGenderChange={handleGenderChange}
                      onMaritalStatusChange={handleMaritalStatusChange}
                    />
                  </div>

                  <div className="flex justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => router.push("/dashboard/student")}
                      className="flex-1 rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-300"
                    >
                      انصراف
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 ${
                        isSaving
                          ? "bg-Primary-3 cursor-not-allowed"
                          : "bg-Primary-6 text-white"
                      }`}
                    >
                      {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                    </button>
                  </div>

                  {saveError && (
                    <div className="mt-4 text-center">
                      <p className="text-sm text-red-600">{saveError}</p>
                    </div>
                  )}

                  {saveSuccess && <div className="mt-4 text-center"></div>}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAccount;
