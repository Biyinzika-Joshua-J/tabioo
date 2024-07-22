'use client';
import Image from 'next/image';
import * as React from 'react';

export interface EmailTemplateProps {
  firstName: string;
  comment: string | null;
  feedbackType: string | null;
  screenshot?: string | null;
}

export const UserFeedback = ({
  firstName,
  comment,
  feedbackType,
  screenshot
}: EmailTemplateProps) => (
  <div>
    <h1>Welcome, {firstName}!</h1>
    <p>
      <strong>Feedback Type:</strong> {feedbackType}
    </p>
    <p>
      <strong>Comment:</strong> {comment}
    </p>

    {/*{screenshot && (
      <div>
        <strong>Screenshot:</strong>
        <Image src={screenshot} alt="Screenshot" style={{ maxWidth: '100%' }} height={1000} width={1000}/>
      </div>
    )}*/}
  </div>
);
