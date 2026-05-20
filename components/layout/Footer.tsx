"use client";
import LogInModal from "@/components/Auth/LogInModal";
import LogInForm from "@/components/Auth/LogInForm";
import Image from "next/image";
import Link from "next/link";
import InstagramIcon from "../icons/InstagramIcon";
import LinkedInIcon from "../icons/LinkedInIcon";
import CopyrightIcon from "../icons/CopyrightIcon";
import Logo from "../icons/Logo";
import LogoText from "../icons/LogoText";
import { useState } from "react";
import { useAuthSlice } from "@/components/hooks/useAuthSlice";
import EitaIcon from "../icons/EitaIcon";
import BaleIcon from "../icons/BaleIcon";
import TelegramIcon from "../icons/TelegramIcon";
import RubikaIcon from "../icons/RubikaIcon";
import ShadIcon from "../icons/ShadIcon";
import FarsIcon from "../icons/FarsIcon";

const Footer = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { isAuthenticated, isInstructor } = useAuthSlice();
  return (
    <>
      <LogInModal
        open={isLoginModalOpen}
        onOpenChange={setIsLoginModalOpen}
        height="xl"
      >
        <LogInForm
          onSuccess={() => {
            setIsLoginModalOpen(false);
          }}
          onClose={() => setIsLoginModalOpen(false)}
        />
      </LogInModal>
      <div className="w-full md:pt-12  bg-background rounded-t-4xl  pb-[70px] lg:p-0">
        <div className="lg:max-w-[1440px] max-w-auto mx-auto lg:flex lg:flex-col lg:gap-[27px] lg:pt-12 lg:pb-6 lg:px-17 px-9">
          <div className="w-full flex flex-col md:flex-row flex-wrap md:justify-between justify-between lg:gap-auto">
            <div className="max-w-full w-full md:w-101 lg:w-[404px] flex flex-col py-9 md:py-0 lg:gap-auto lg:mx-0 ml-auto">
              <div className="flex  gap-2 w-21 h-8">
                <Link href="/" className="flex items-center w-21 h-8">
                  <Logo />
                  <LogoText />
                </Link>
              </div>
              <p className=" text-sm leading-[2] tracking-normal text-right align-middle md:pb-3">
                هانیل، پلتفرمی نوین و جامع برای زنان است که بستری برای ارتقای
                سبک زندگی، ایفای نقش‌های اجتماعی و اشتغال منعطف را فراهم می‌کند.
              </p>
            </div>

            <div className=" md:flex md:w-1/2 lg:w-fit pt-2 flex  gap-x-4 sm:gap-x-6  md:justify-between lg:justify-start lg:gap-[110px] text-sm text-right whitespace-nowrap">
              <div className="flex flex-col gap-[26px] lg:gap-6">
                <Link href="/course">دوره‌ها</Link>
                <Link href="/events">رویدادها</Link> {/* <p>آکادمی‌ها</p> */}
                <Link href="/instructors">مربیان</Link>
              </div>
              <div className="flex flex-col gap-[26px] lg:gap-6">
                {/* <p>پشتیبانی</p> */}
                <Link href="https://hanil.life/blog/faq">سوالات متداول</Link>

                <Link href="https://hanil.life/blog/rules">
                  قوانین و مقررات
                </Link>
                {/* <p>درخواست ایجاد آکادمی</p> */}
                <Link href="https://hanil.life/blog">مجله</Link>
              </div>
              <div className="flex flex-col gap-[26px] lg:gap-6">
                <Link href="https://hanil.life/blog/about-us">درباره ما</Link>
                <Link href="https://hanil.life/blog/contact-us">
                  ارتباط با ما
                </Link>
                {!isInstructor && (
                  <Link
                    href={isAuthenticated ? "/become-instructor" : "#"}
                    onClick={(e) => {
                      if (!isAuthenticated) {
                        e.preventDefault();
                        if (window.innerWidth < 1024) {
                          window.location.href = "/login";
                        } else {
                          setIsLoginModalOpen(true);
                        }
                      }
                    }}
                  >
                    مربی شو
                  </Link>
                )}
              </div>
            </div>

            {/* لینک‌ها برای دسکتاپ */}
            {/* <div className="hidden lg:flex flex-col gap-[26px] text-[14px] text-right whitespace-nowrap">
              <Link href="/course">دوره‌ها</Link>
              <p>رویدادها</p>
              <p>آکادمی‌ها</p>
              <Link href="/instructors">مربیان</Link>
            </div>
            <div className="hidden lg:flex flex-col gap-[26px] text-[14px] text-right whitespace-nowrap">
              <p>پشتیبانی</p>
              {!isInstructor && (
                <Link
                  href={isAuthenticated ? "/become-instructor" : "#"}
                  onClick={(e) => {
                    if (!isAuthenticated) {
                      e.preventDefault();
                      setIsLoginModalOpen(true);
                    }
                  }}
                >
                  مربی شو
                </Link>
              )}
              <p>درخواست ایجاد آکادمی</p>
            </div>
            <div className="hidden lg:flex flex-col gap-[26px] text-[14px] text-right whitespace-nowrap">
              <p>درباره ما</p>
              <p>ارتباط با ما</p>
              <p>سوالات متداول</p>
              <p>قوانین و مقررات</p>
            </div> */}

            {/* تصویر پایین در حالت موبایل/تبلت */}
            {/* <div className=" flex justify-end w-full mt-6 lg:w-[115px] lg:h-[123px] lg:relative">
              <div className="w-[77px] h-[83px] lg:w-[115px] lg:h-[123px] relative">
                <Link href="https://trustseal.enamad.ir/?id=489673">
                  <Image
                    src="/images/image1.svg"
                    alt="footer image"
                    fill
                    className="object-contain"
                  />
                </Link>
              </div>
            </div> */}
            <a
              referrerPolicy="origin"
              target="_blank"
              href="https://trustseal.enamad.ir/?id=489673&amp;Code=ZR4JWWqIanqVHlQnUSlmLyHvVjwMLBl3"
            >
              <img
                referrerPolicy="origin"
                src="https://trustseal.enamad.ir/logo.aspx?id=489673&amp;Code=ZR4JWWqIanqVHlQnUSlmLyHvVjwMLBl3"
                alt=""
                // code="ZR4JWWqIanqVHlQnUSlmLyHvVjwMLBl3"
                data-code="ZR4JWWqIanqVHlQnUSlmLyHvVjwMLBl3"
              />
            </a>
            {/* تصویر برای دسکتاپ
            <div className="hidden lg:flex lg:w-[115px] lg:h-[123px] lg:relative ">
              <Image
                src="/images/2.png"
                alt="footer image"
                fill
                className="object-contain"
              />
            </div> */}
          </div>

          {/* شبکه اجتماعی */}
          <div className="lg:px-0 flex items-center lg:flex-col md:items-start md:gap-2 py-7 lg:py-0">
            <p className="text-right text-sm">
              ما را در شبکه‌های اجتماعی دنبال کنید.
            </p>
            <div className="flex flex-wrap lg:flex-nowrap gap-1.5 mr-auto lg:mr-0">
              <Link
                href="https://t.me/hanil_life"
                target="_blank"
                rel="noopener noreferrer"
              >
                <TelegramIcon />
              </Link>
              <Link
                href="https://www.instagram.com/hanil.life?igsh=ZmdiM3Q0aHZpamxv"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
              </Link>
              <Link
                href="https://rubika.ir/page/Hanil_Life"
                target="_blank"
                rel="noopener noreferrer"
              >
                <RubikaIcon />
              </Link>
              <Link
                href="https://farsnews.ir/Hanil_life"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FarsIcon />
              </Link>
              <Link
                href="https://shad.ir/Hanil_life"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ShadIcon />
              </Link>
              <Link
                href="https://ble.ir/@hanil_life"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BaleIcon />
              </Link>
              <Link
                href="https://eitaa.com/hanil_life"
                target="_blank"
                rel="noopener noreferrer"
              >
                <EitaIcon size={32} />
              </Link>
              <Link
                href="https://www.linkedin.com/company/hanil/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon />
              </Link>
            </div>
          </div>
        </div>

        {/* کپی‌رایت */}
        <div className="text-center text-sm border-t-2 flex flex-col gap-2 ">
          <p className="pt-2">
            کلیه حقوق مادی و معنوی این پلتفرم متعلق به هانیل می‌باشد.
          </p>
          <div className="flex justify-center items-center gap-1">
            <CopyrightIcon />
            <p>{"1404".replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
