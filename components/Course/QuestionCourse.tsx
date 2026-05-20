"use client";

import { NextPage } from "next";
import { useEffect, useState } from "react";
import { FAQ } from "@/types/CreateCourse";
import { XIcon } from "lucide-react";
import { FrequentlyAskedQuestion } from "@/types/course";

interface InternalQuestion extends FAQ {
  id: string;
}

interface Props {
  title?: string;
  initialQuestions?: FrequentlyAskedQuestion[];
  onChange?: (questions: FAQ[]) => void;
  buttonText?: string;
}

const QuestionCourse: NextPage<Props> = ({
  title = "سوالات متداول (اختیاری)",
  initialQuestions = [],
  onChange,
  buttonText = "افزودن سوال",
}) => {
  const [questions, setQuestions] = useState<InternalQuestion[]>([]);
  // Generate a unique ID for each question
  function generateId() {
    return Math.random().toString(36).substring(2, 9);
  }

  const handleQuestionChange = (
    id: string,
    field: "question" | "answer",
    value: string,
  ) => {
    const updatedQuestions = questions.map((q) =>
      q.id === id ? { ...q, [field]: value } : q,
    );
    setQuestions(updatedQuestions);

    // Remove id from questions before passing to onChange
    if (onChange) {
      const cleanQuestions = updatedQuestions.map(({ question, answer }) => ({
        question,
        answer,
      }));
      onChange(cleanQuestions);
    }
  };

  const handleAddQuestion = () => {
    const newQuestions = [
      ...questions,
      { id: generateId(), question: "", answer: "" },
    ];
    setQuestions(newQuestions);

    // Remove id from questions before passing to onChange
    if (onChange) {
      const cleanQuestions = newQuestions.map(({ question, answer }) => ({
        question,
        answer,
      }));
      onChange(cleanQuestions);
    }
  };

  const handleRemoveQuestion = (id: string) => {
    if (questions.length === 1) {
      // Keep at least one question box
      const resetQuestions = [{ id: generateId(), question: "", answer: "" }];
      setQuestions(resetQuestions);

      if (onChange) {
        onChange([{ question: "", answer: "" }]);
      }
      return;
    }

    const filteredQuestions = questions.filter((q) => q.id !== id);
    setQuestions(filteredQuestions);

    // Remove id from questions before passing to onChange
    if (onChange) {
      const cleanQuestions = filteredQuestions.map(({ question, answer }) => ({
        question,
        answer,
      }));
      onChange(cleanQuestions);
    }
  };

  useEffect(() => {
    if (questions.length < 1 && initialQuestions?.length >= 1) {
      setQuestions(initialQuestions.map((q) => ({ ...q, id: q._id })));
    }
  }, [initialQuestions, questions]);
  return (
    <div className="space-y-4">
      {title && <h3 className="text-base font-semibold">{title}</h3>}

      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="rounded-lg border relative">
            <button
              type="button"
              onClick={() => handleRemoveQuestion(q.id)}
              className="absolute top-2 left-2 text-gray-400 hover:text-gray-600"
              aria-label="حذف سوال"
            >
              <XIcon size={18} />
            </button>

            <div className="">
              <div>
                <input
                  type="text"
                  value={q.question}
                  placeholder="صورت سوال را اینجا بنویسید...."
                  onChange={(e) =>
                    handleQuestionChange(q.id, "question", e.target.value)
                  }
                  className="w-full px-4 py-3 border-b focus:outline-none text-base font-normal leading-[110%]"
                />
              </div>

              <div>
                <textarea
                  value={q.answer}
                  onChange={(e) =>
                    handleQuestionChange(q.id, "answer", e.target.value)
                  }
                  placeholder="جواب سوال بالا را اینجا بنویسید..."
                  className="w-full px-4 py-3 rounded-md focus:outline-none text-base min-h-[120px] font-normal leading-[110%]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-start mt-7">
        <div
          onClick={handleAddQuestion}
          className="flex items-center gap-2 text-Primary-6 text-xs font-medium leading-[180%] cursor-pointer"
        >
          <span>+</span>
          <span>{buttonText}</span>
        </div>
      </div>
    </div>
  );
};

export default QuestionCourse;
