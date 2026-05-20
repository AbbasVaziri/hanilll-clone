import Modal from "@/components/reusableComponents/Modal";
import ButtonForm from "@/components/reusableComponents/Button";
import InstructorCheck from "@/components/icons/InstructorCheck";

interface InstructorSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstructorSuccessModal = ({
  isOpen,
  onClose,
}: InstructorSuccessModalProps) => {
  return (
    <Modal open={isOpen} onOpenChange={onClose} width="sm" hasCloseIcon={false}>
      <div className="flex flex-col items-center justify-center  text-center bg-white   ">
        <div className="rounded-full mb-4">
          <InstructorCheck />
        </div>
        <h2 className="text-xl  mb-4 text-content-confirmGreen">
          ثبت‌نام شما به عنوان مربی در پلتفرم هانیل موفقیت ‌آمیز بود.
        </h2>
        <p className="text-lg mb-6">
          اکنون می‌توانید اولین دوره خود را از طریق پیشخوان تدریس بارگذاری کنید.
          پس از تأیید تیم هانیل، دوره شما برای همه در پلتفرم قابل مشاهده خواهد
          بود{" "}
        </p>

        <ButtonForm
          buttonType="button"
          text="مشاهده پیشخوان تدریس  "
          className="w-full !bg-white !text-Primary-6 !border !h-12 !text-lg"
          onClick={() => {
            onClose();
            window.location.href = "/dashboard/instructor";
          }}
        />
      </div>
    </Modal>
  );
};
