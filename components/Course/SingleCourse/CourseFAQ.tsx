import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ArrowAccordion from "@/components/icons/ArrowAccordion";
import IntroductionIcon from "@/components/icons/IntroductionIcon";
import { FrequentlyAskedQuestion } from "@/types/course";

interface Props {
  questions: FrequentlyAskedQuestion[];
  desktop?: boolean;
}

const CourseFAQ = ({ questions, desktop }: Props) => {
  const containerId = desktop ? "questionsD" : "questions";
  const containerClasses = desktop
    ? "rounded-3xl bg-white p-8 flex flex-col pb-10 mt-6"
    : "rounded-3xl px-4 pt-6 flex flex-col pb-10 -mt-5 relative bg-background";

  return (
    <div id={containerId} className={containerClasses}>
      <div className="flex gap-2 mb-5 items-center">
        <IntroductionIcon />
        <p className="text-Generic-Black text-lg font-medium leading-[110%]">
          سوالات متداول
        </p>
      </div>
      <div className="text-black">
        <Accordion type="single" defaultValue="item-0" collapsible>
          {questions?.map((item, index) => (
            <AccordionItem
              value={`item-${index}`}
              className="lg:border lg:rounded-lg lg:last:border-b bg-white rounded-lg mb-4"
              key={index}
            >
              <AccordionTrigger className="group hover:no-underline cursor-pointer flex items-center transition-all duration-300 bg-Primary-7 lg:bg-Primary-6 lg:!rounded-b-0 px-4 py-3 lg:mb-0 lg:rounded-lg !text-white accordionTrigger">
                <span>{item?.question}</span>
                <div className="flex">
                  <ArrowAccordion className="group-data-[state=open]:rotate-180 group-data-[state=open]:stroke-white group-data-[state=closed]:stroke-black transition-transform duration-200" />
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-6 pt-4">
                {item?.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default CourseFAQ;
