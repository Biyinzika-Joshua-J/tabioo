'use client';
import Image from 'next/image';
import { FeedbackType, feedbackTypes } from '..';
import { CloseButton } from '../../CloseButton';
interface FeedbackTypeStepProps {
  /* the interface receives a props named onFeedbackTypeChanged
     with a function setFeedbackType */
  onFeedbackTypeChanged: (type: FeedbackType) => void;
}
export function FeedbackTypeStep({ onFeedbackTypeChanged }: FeedbackTypeStepProps) {
  return (
    <>
      <header>
        <span className="text-xl leading-6 text-accent">Please give us your feedback!</span>
        <CloseButton />
      </header>
      <div className="flex py-8 gap-2 w-full">
        {Object.entries(feedbackTypes).map(([key, value]) => {
          return (
            <button
              key={key}
              className="bg-zinc-800 rounded py-5 w-24 flex1 flex flex-col items-center gap-2 border-2 border-transparent hover:border-primary focus:border-primary focus:outline-none"
              type="button"
              onClick={() => onFeedbackTypeChanged(key as FeedbackType)}
              /*set feedback type to the key of the feedback type
                            we are inferring manually the type of the key -> AS */
            >
              <Image src={value.image.source} alt={value.image.alt} height={30} width={30} />
              <span className="text-accent">{value.title}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
