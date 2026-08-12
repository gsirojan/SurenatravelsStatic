export default function Footer() {
  return (
    <div className="container mx-auto mt-8 md:mt-12">
      <div className="flex flex-wrap gap-4 md:gap-10 justify-center px-4 md:px-16 py-8 md:py-12 text-center">
        <h1 className="text-[#180161] text-sm md:text-md">Surena Travels Pvt Limited</h1>
        <h1 className="text-[#180161] text-sm md:text-md">© All Rights Reserved</h1>
        <a href="/refund-cancellation">
          <h1 className="text-[#180161] text-sm md:text-md hover:text-[#4F1787] transition-colors">
            Refund &amp; Cancellation Policy
          </h1>
        </a>
        <a href="/terms-conditions">
          <h1 className="text-[#180161] text-sm md:text-md hover:text-[#4F1787] transition-colors">
            Terms and Conditions
          </h1>
        </a>
        <a
          href="/privacy-policy"
          className="text-[#180161] text-sm md:text-md hover:text-[#4F1787] transition-colors"
        >
          Privacy Policy
        </a>
        <a href="/contact">
          <h1 className="text-[#180161] text-sm md:text-md hover:text-[#4F1787] transition-colors">
            Contact Us
          </h1>
        </a>
      </div>
    </div>
  );
}
