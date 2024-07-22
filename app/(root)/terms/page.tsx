import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Terms and conditions',
  description: 'A database schema design tool.'
};

const TermsAndConditions = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-32">
      <h1 className="text-center heading-1">Terms and Conditions</h1>
      <h2 className="heading-2">1. Introduction</h2>
      <p className="mb-8">
        Welcome to Tabioo! These terms and conditions outline the rules and regulations for the use
        of Tabioo&apos;s Website, located at Tabioo.com. By accessing this website we assume you
        accept these terms and conditions. Do not continue to use Tabioo if you do not agree to take
        all of the terms and conditions stated on this page.
      </p>

      <h2 className="heading-2">2. Intellectual Property Rights</h2>
      <p className="mb-8">
        Other than the content you own, under these terms, Tabioo and/or its licensors own all the
        intellectual property rights and materials contained in this Website.
      </p>

      <h2 className="heading-2">3. Restrictions</h2>
      <p className="mb-2">You are specifically restricted from all of the following:</p>
      <ul className="mb-8 ml-10">
        <li className="list-disc">publishing any Website material in any other media;</li>
        <li className="list-disc">
          selling, sublicensing and/or otherwise commercializing any Website material;
        </li>
        <li className="list-disc">publicly performing and/or showing any Website material;</li>
        <li className="list-disc">
          using this Website in any way that is or may be damaging to this Website;
        </li>
        <li className="list-disc">
          using this Website in any way that impacts user access to this Website;
        </li>
        <li className="list-disc">
          using this Website contrary to applicable laws and regulations, or in any way may cause
          harm to the Website, or to any person or business entity;
        </li>
        <li className="list-disc">
          engaging in any data mining, data harvesting, data extracting or any other similar
          activity in relation to this Website;
        </li>
        <li className="list-disc">using this Website to engage in any advertising or marketing.</li>
      </ul>

      <h2 className="heading-2">4. Disclaimer</h2>
      <p className="mb-8">
        This Website is provided &quot;as is&quot;, with all faults, and Tabioo express no
        representations or warranties, of any kind related to this Website or the materials
        contained on this Website. Also, nothing contained on this Website shall be interpreted as
        advising you.
      </p>

      <h2 className="heading-2">5. Limitation of Liability</h2>
      <p className="mb-8">
        In no event shall Tabioo, nor any of its officers, directors and employees, shall be held
        liable for anything arising out of or in any way connected with your use of this website
        whether such liability is under contract. Tabioo, including its officers, directors and
        employees shall not be held liable for any indirect, consequential or special liability
        arising out of or in any way related to your use of this Website.
      </p>

      <h2 className="heading-2">6. Indemnification</h2>
      <p className="mb-8">
        You hereby indemnify to the fullest extent Tabioo from and against any and/or all
        liabilities, costs, demands, causes of action, damages and expenses arising in any way
        related to your breach of any of the provisions of these Terms.
      </p>

      <h2 className="heading-2">7. Severability</h2>
      <p className="mb-8">
        If any provision of these Terms is found to be invalid under any applicable law, such
        provisions shall be deleted without affecting the remaining provisions herein.
      </p>

      <h2 className="heading-2">8. Variation of Terms</h2>
      <p>
        Tabioo is permitted to revise these Terms at any time as it sees fit, and by using this
        Website you are expected to review these Terms on a regular basis.
      </p>
    </div>
  );
};

export default TermsAndConditions;
