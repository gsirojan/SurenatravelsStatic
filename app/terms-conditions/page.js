import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function TermsConditionsPage() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6 md:py-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-[#4F1787]">
          Terms and Conditions
        </h1>
        <p className="mb-4 text-sm md:text-base">
          Welcome to Surena Travels Pvt Limited! These Terms and Conditions (&apos;Terms&apos;)
          govern your use of our services and website. By using our services, you agree to
          these Terms. Please read them carefully.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">1. Services</h2>
        <p className="mb-4 text-sm md:text-base">
          We provide passenger transport services between Batticaloa and Colombo. Our services
          include comfortable seating, USB charging, and free water bottles. We also offer
          parcel services.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          2. Booking and Payment
        </h2>
        <p className="mb-4 text-sm md:text-base">
          Bookings can be made through our website or directly at our office. Payment for
          services must be completed at the time of booking. We accept various forms of payment
          as detailed on our booking page.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          3. Cancellations and Refunds
        </h2>
        <p className="mb-4 text-sm md:text-base">
          Cancellations must be made at least 24 hours before the scheduled departure time to
          receive a full refund. Refunds will be processed in accordance with our refund policy,
          which is available on our website.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          4. Responsibilities
        </h2>
        <p className="mb-4 text-sm md:text-base">
          You are responsible for ensuring that you arrive at the designated pickup location on
          time. We are not responsible for any delays or issues caused by factors outside our
          control.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          5. Limitation of Liability
        </h2>
        <p className="mb-4 text-sm md:text-base">
          Our liability for any loss or damage arising from our services is limited to the
          maximum extent permitted by law. We are not liable for any indirect, incidental, or
          consequential damages.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">
          6. Changes to Terms
        </h2>
        <p className="mb-4 text-sm md:text-base">
          We reserve the right to modify these Terms at any time. Any changes will be posted on
          our website, and your continued use of our services constitutes acceptance of the
          updated Terms.
        </p>

        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-[#4F1787]">7. Contact Us</h2>
        <p className="mb-4 text-sm md:text-base">
          If you have any questions about these Terms and Conditions, please contact us at:
        </p>
        <address className="mb-4 text-sm md:text-base">
          Surena Travels Pvt Limited
          <br />
          Email: info@surena-travels.com
          <br />
          Phone: +94 123 456 789
        </address>
      </div>
      <Footer />
    </>
  );
}
