export const validateForm = (userData: any) => {
  if (!userData.name.trim()) {
    return "لطفا نام خود را وارد کنید";
  }
  if (!userData.lastName.trim()) {
    return "لطفا نام خانوادگی خود را وارد کنید";
  }
  if (
    userData.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email.trim())
  ) {
    return "لطفا یک ایمیل معتبر وارد کنید";
  }
  if (userData.nationalCode && !/^\d{10}$/.test(userData.nationalCode.trim())) {
    return "کد ملی باید 10 رقم باشد";
  }
  return null;
};
