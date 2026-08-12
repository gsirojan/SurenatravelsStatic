import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-[#4F1787]">
          Privacy Policy
        </h1>
        <p className="mb-4 text-sm md:text-base">
          This Privacy Policy explains how Surena Travels Pvt Limited (&apos;we,&apos;
          &apos;us,&apos; or &apos;our&apos;) collects, uses, discloses, and protects your
          information when you use our services and visit our website.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          Information We Collect
        </h2>
        <p className="mb-4 text-sm md:text-base">We may collect the following types of information:</p>
        <ul className="list-disc list-inside mb-4 text-sm md:text-base">
          <li>
            Personal Identification Information: Name, contact details, and other information
            you provide when booking our services.
          </li>
          <li>
            Usage Data: Information about your interactions with our website, such as IP
            addresses, browser types, and pages visited.
          </li>
        </ul>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          How We Use Your Information
        </h2>
        <p className="mb-4 text-sm md:text-base">We use the information we collect for the following purposes:</p>
        <ul className="list-disc list-inside mb-4 text-sm md:text-base">
          <li>To provide and manage our services.</li>
          <li>To communicate with you, including sending updates and promotional materials.</li>
          <li>To improve our website and services based on your feedback and usage patterns.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          Information Sharing and Disclosure
        </h2>
        <p className="mb-4 text-sm md:text-base">
          We do not sell, trade, or otherwise transfer your personal information to outside
          parties except in the following circumstances:
        </p>
        <ul className="list-disc list-inside mb-4 text-sm md:text-base">
          <li>With your consent.</li>
          <li>To comply with legal obligations or enforce our policies.</li>
          <li>To protect our rights, property, or safety, and that of our users or others.</li>
        </ul>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">Data Security</h2>
        <p className="mb-4 text-sm md:text-base">
          We implement a variety of security measures to maintain the safety of your personal
          information. However, please be aware that no method of transmission over the
          Internet or electronic storage is completely secure.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">Your Rights</h2>
        <p className="mb-4 text-sm md:text-base">
          You have the right to access, correct, or delete your personal information. To
          exercise these rights, please contact us using the information provided below.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">Contact Us</h2>
        <p className="mb-4 text-sm md:text-base">
          If you have any questions or concerns about this Privacy Policy, please contact us at:
        </p>
        <address className="mb-4 text-sm md:text-base">
          Surena Travels Pvt Limited
          <br />
          Email: info@surena-travels.com
          <br />
          Phone: +94 123 456 789
        </address>
        <p className="mb-4 text-sm md:text-base">
          This Privacy Policy may be updated from time to time. We will notify you of any
          changes by posting the new Privacy Policy on our website.
        </p>
      </div>
      <Footer />
    </>
  );
}
