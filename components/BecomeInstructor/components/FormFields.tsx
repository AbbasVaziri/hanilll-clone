import { Control, FieldValues } from "react-hook-form";
import { FormInput } from "@/components/reusableComponents/Input";
import TextareaForm from "@/components/reusableComponents/Textarea";
import { FormData } from "../types";

interface FormFieldsProps {
  control: Control<FormData>;
  onUsernameBlur?: (username: string) => void;
  usernameError?: string;
  isCheckingUsername?: boolean;
  isUsernameAvailable?: boolean | null;
}

function asControlFieldValues<T extends FieldValues>(
  control: Control<T>,
): Control<FieldValues> {
  return control as unknown as Control<FieldValues>;
}

export const FormFields = ({
  control,
  onUsernameBlur,
  usernameError,
  isCheckingUsername,
  isUsernameAvailable,
}: FormFieldsProps) => {
  const handleUsernameBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const input = e.target as HTMLInputElement;
    if (input.name === "username" && onUsernameBlur) {
      onUsernameBlur(input.value);
    }
  };

  return (
    <>
      <div onBlur={handleUsernameBlur}>
        <label className="block font-medium text-sm text-gray-700 mb-1">
          نام کاربری
        </label>
        <FormInput
          label=""
          isLength={true}
          maxLength={40}
          placeholder="نام کاربری"
          inputProps={{
            control: asControlFieldValues(control),
            name: "username",
            defaultValue: "",
            rules: {
              required: "نام کاربری الزامی است",
              pattern: {
                value: /^[a-zA-Z0-9._]+$/,
                message:
                  "نام کاربری فقط می‌تواند شامل حروف انگلیسی، اعداد و نقطه باشد. حروف فارسی مجاز نیستند",
              },
            },
          }}
        />
        <div className="h-6 mt-1">
          {usernameError && (
            <p className="text-sm text-red-500">{usernameError}</p>
          )}
          {isUsernameAvailable === true && !isCheckingUsername && (
            <p className="text-sm text-green-500">نام کاربری در دسترس است</p>
          )}
        </div>
      </div>

      <div className="">
        <label className="block font-medium text-sm text-gray-700 mb-1">
          تخصص
        </label>
        <FormInput
          label=""
          isLength={true}
          placeholder="تخصص"
          inputProps={{
            control: asControlFieldValues(control),
            name: "expertise",
            defaultValue: "",
            rules: { required: "تخصص الزامی است" },
          }}
        />
      </div>

      <div className="space-y-2">
        <label className="block font-medium text-sm text-gray-700 mb-1">
          روایت من
        </label>
        <TextareaForm
          label=""
          isLength={true}
          placeholder="روایت در این قسمت داستان خودتان را به صورت جذاب و خلاقانه بنویسید..."
          maxLength={1000}
          inputProps={{
            control: asControlFieldValues(control),
            name: "aboutme",
            defaultValue: "",
            rules: { required: "روایت من الزامی است" },
          }}
          className="min-h-[130px] max-h-[200px] w-full border border-Neutral-6 rounded-md px-3 py-3"
        />
      </div>
    </>
  );
};
