import { EmailTemplateProps, UserFeedback } from '@/components/email-templates/UserFeedback';
import { NextRequest } from 'next/server';
/* import { Resend } from 'resend';
import { renderAsync } from '@react-email/render';

const resend = new Resend(process.env.RESEND_API_KEY); */

export async function POST(request: NextRequest) {
  /*try {
    const { screenshot, comment, feedbackType } = await request.json();

    const email = `<html>
      <body>
         <div>
            <h1>Hey Joshua!</h1>
            <p>A user sent in some feedback. Check it out.</p>
            <p><strong>Feedback Type:</strong> ${feedbackType}</p>
            <p><strong>Comment:</strong> ${comment}</p>

          
            <div>
                <strong>Screenshot:</strong>
                <img src="${screenshot}" alt="Screenshot" style="max-width: 100%;" />
            
            </div>
          
        </div>
      </body>
    </html>`;

    const { data, error } = await resend.emails.send({
      from: 'Joshua <josh@tabioo.com>',
      to: ['joshuabiyinzika22@gmail.com'],
      subject: 'Tabioo feedback',
      html: email,
      attachments: [
        {
          filename: 'Screenshot.png',
          content: screenshot
        }
      ]
    });

    if (error) {
      console.log(error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    console.log(error);
    return Response.json({ error }, { status: 500 });
  } */

  return Response.json({ msg: 'Hello world!' });
}
