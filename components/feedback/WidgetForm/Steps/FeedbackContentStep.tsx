'use client';
import { ArrowLeft } from 'phosphor-react';
import { FormEvent, useState } from 'react';
import { FeedbackType, feedbackTypes } from '..';
import { CloseButton } from '../../CloseButton';
import { Loading } from '../Loading';
import { ScreenshotButton } from '../ScreenshotButton';
import Image from 'next/image';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import { useToast } from '@/components/ui/use-toast';

interface FeedbackContentStepProps {
  feedbackType: FeedbackType;
  onFeedbackRestartRequest: () => void;
  onFeedbackSent: () => void;
}
export function FeedbackContentStep({
  feedbackType,
  onFeedbackRestartRequest,
  onFeedbackSent
}: FeedbackContentStepProps) {
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const feedbackTypeData = feedbackTypes[feedbackType];
  const [comment, setComment] = useState('');
  const [isSendingFeedback, setIsSendingFeedback] = useState(false);

  const { toast } = useToast();

  async function handleSubmitFeedback(e: FormEvent) {
    e.preventDefault();
    setIsSendingFeedback(true);
    // console.log({screenshot, comment, feedbackType});

    try {
      const response = await axios.post('/api/send', {
        screenshot,
        comment,
        feedbackType
      });

      if (response) {
        toast({
          title: 'Feedback submited! Thank you so much!'
        });
      }
    } catch (error) {
      console.log(error);
    }
    /*
      await api.post('/feedbacks', {
        type: feedbackType,
        comment,
        screenshot,
      });
    */
    console.log('Sending feedback to api');

    setIsSendingFeedback(false);
    onFeedbackSent();
  }
  return (
    <>
      <header>
        <button
          type="button"
          className="absolute top-5 left-5 text-zinc-400 hover:text-zinc-100"
          onClick={onFeedbackRestartRequest}
        >
          <ArrowLeft weight="bold" w-4 h-4 />
        </button>

        <span className="text-xl leading-6 flex items-center gap-2 mt-2 text-accent">
          {feedbackTypeData.icon}
          {feedbackTypeData.title}
        </span>
        <CloseButton />
      </header>
      <form onSubmit={handleSubmitFeedback} className="my-4 w-full">
        <Textarea
          className="min-w-[384px] w-full min-h-[112px] text-sm 
        placeholder-accent text-accent border-zinc-400 bg-transparent rounded-md 
        focus:border-brand-500 focus:ring-brand-500 focus:ring-1  resize-none 
          scrollbar-thumb-zinc-700 scrollbar-track-transparent scrollbar-thin focus:outline-none"
          placeholder="Tell in detail what is happening"
          onChange={(e) => setComment(e.target.value)}
        />
        <footer className=" flex gap-2 mt-2">
          <ScreenshotButton screenshot={screenshot} onScreenshotTook={setScreenshot} />
          <Button
            variant={'outline'}
            type="submit"
            disabled={comment.length === 0 || isSendingFeedback} //* if comment is empty, disable the button
            className="p-2  rounded-md flex-1 justify-center
          items-center text-sm disabled:cursor-not-allowed
          "
          >
            {isSendingFeedback ? <Loading /> : 'Send feedback'}
          </Button>
        </footer>
      </form>
    </>
  );
}
