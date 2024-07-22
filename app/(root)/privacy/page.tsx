import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'A database schema design tool.'
};

const PrivacyPolicy = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-32">
      <h1 className="heading-1 text-center">Privacy Policy</h1>
      <h2 className="heading-2">1. Introduction</h2>
      <p className="mb-8">
        Welcome to Tabioo! This Privacy Policy describes how Tabioo collects, uses, and shares
        information when you use our platform. By accessing or using Tabioo, you agree to the terms
        of this Privacy Policy.
      </p>

      <h2 className="heading-2">2. Information We Collect</h2>
      <p className="mb-4">We may collect the following types of information:</p>
      <ul className="mb-8 ml-10">
        <li className="list-disc">
          Personal Information: Name, email address, phone number, resume, and any other information
          you voluntarily provide.
        </li>
        <li className="list-disc">
          Usage Information: Information about your interactions with our platform, such as the
          pages you visit, the jobs you view, and your search queries.
        </li>
        <li className="list-disc">
          Device Information: Information about the device you use to access our platform, such as
          your IP address, browser type, and operating system.
        </li>
      </ul>

      <h2 className="heading-2">3. How We Use Your Information</h2>
      <p className="mb-2">We may use the information we collect for the following purposes:</p>
      <ul className="mb-8 ml-10">
        <li className="list-disc">To provide and maintain our platform;</li>
        <li className="list-disc">To personalize your experience;</li>
        <li className="list-disc">To analyze usage trends and improve our platform;</li>
        <li className="list-disc">
          To communicate with you, including responding to your inquiries and providing updates;
        </li>
        <li className="list-disc">To comply with legal obligations.</li>
      </ul>

      <h2 className="heading-2">4. Information Sharing</h2>
      <p className="mb-2">
        We may share your information with third parties for the following purposes:
      </p>
      <ul className="mb-8 ml-10">
        <li className="list-disc">
          Service Providers: We may share information with third-party service providers who help us
          operate our platform;
        </li>
        <li className="list-disc">
          Legal Compliance: We may disclose information in response to legal requests or to comply
          with applicable laws;
        </li>
        <li className="list-disc">
          Business Transfers: We may transfer information in connection with a merger, acquisition,
          or sale of assets.
        </li>
      </ul>

      <h2 className="heading-2">5. Your Choices</h2>
      <p className="mb-2">You have the following choices regarding your information:</p>
      <ul className="mb-8 ml-10">
        <li className="list-disc">
          You can access and update certain personal information by logging into your account;
        </li>
        <li className="list-disc">
          You can opt-out of receiving promotional communications from us by following the
          instructions provided in the communication;
        </li>
        <li className="list-disc">
          You can delete your account by contacting us using the information provided below.
        </li>
      </ul>

      <h2 className="heading-2">6. Data Security</h2>
      <p className="mb-8">
        We take reasonable measures to protect your information from unauthorized access, use, or
        disclosure. However, no method of transmission over the Internet or electronic storage is
        100% secure.
      </p>

      <h2 className="heading-2">7. Children&apos;s Privacy</h2>
      <p className="mb-8">
        Our platform is not intended for children under the age of 13, and we do not knowingly
        collect personal information from children under this age.
      </p>

      <h2 className="heading-2">8. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will notify you of any changes by
        posting the new Privacy Policy on this page.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
