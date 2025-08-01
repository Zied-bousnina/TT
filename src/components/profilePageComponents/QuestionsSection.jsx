import React from 'react';

const QuestionsSection = ({ questions }) => {
  console.log('question ', questions);

  return (
    <div className="flex flex-col gap-6 w-full" id="questions">
      <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-normal">
        Questions
      </p>
      <div className="grid grid-cols-2 gap-4 w-full">
        {questions.map((item, index) => (
          <div
            key={index}
            className="bg-[#252525] rounded-xl px-6 py-4 w-full flex flex-col gap-2"
          >
            <p className="text-[#F2F2F2] font-inter text-[1rem] font-semibold leading-none">
              {item.question}
            </p>

            <p className="text-[rgba(242,242,242,0.5)] font-inter text-[0.875rem] font-normal leading-none mt-1">
              {item.reponse}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionsSection;
