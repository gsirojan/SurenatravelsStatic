import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <div className="container mx-auto mt-12 md:mt-24 px-4">
          <h1 className="text-[#180161] font-bold text-3xl md:text-4xl lg:text-5xl text-center">
            Contact Us
          </h1>
          <h1 className="text-[#4F1787] font-bold text-lg md:text-xl lg:text-2xl text-center mt-8 md:mt-12">
            We are open 7 days a week, ready to assist with all your travel needs.
          </h1>
        </div>
        <div className="container mx-auto mt-12 md:mt-20 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="text-center bg-slate-50 py-6 px-4 md:px-6 rounded-lg">
              <div className="flex justify-center mb-4">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  className="text-[#4F1787] text-3xl md:text-4xl"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M391 480c-19.52 0-46.94-7.06-88-30-49.93-28-88.55-53.85-138.21-103.38C116.91 298.77 93.61 267.79 61 208.45c-36.84-67-30.56-102.12-23.54-117.13C45.82 73.38 58.16 62.65 74.11 52a176.3 176.3 0 0 1 28.64-15.2c1-.43 1.93-.84 2.76-1.21 4.95-2.23 12.45-5.6 21.95-2 6.34 2.38 12 7.25 20.86 16 18.17 17.92 43 57.83 52.16 77.43 6.15 13.21 10.22 21.93 10.23 31.71 0 11.45-5.76 20.28-12.75 29.81-1.31 1.79-2.61 3.5-3.87 5.16-7.61 10-9.28 12.89-8.18 18.05 2.23 10.37 18.86 41.24 46.19 68.51s57.31 42.85 67.72 45.07c5.38 1.15 8.33-.59 18.65-8.47 1.48-1.13 3-2.3 4.59-3.47 10.66-7.93 19.08-13.54 30.26-13.54h.06c9.73 0 18.06 4.22 31.86 11.18 18 9.08 59.11 33.59 77.14 51.78 8.77 8.84 13.66 14.48 16.05 20.81 3.6 9.53.21 17-2 22-.37.83-.78 1.74-1.21 2.75a176.49 176.49 0 0 1-15.29 28.58c-10.63 15.9-21.4 28.21-39.38 36.58A67.42 67.42 0 0 1 391 480z"></path>
                </svg>
              </div>
              <a
                href="tel:+94771075670"
                className="text-[#4F1787] text-lg md:text-xl font-medium mt-4 md:mt-6 block"
              >
                +94 771075670
              </a>
              <a
                href="tel:+652226152"
                className="text-[#4F1787] text-lg md:text-xl font-medium mt-2 md:mt-4 block"
              >
                +65 2226152
              </a>
            </div>
            <div className="text-center bg-slate-50 py-6 px-4 md:px-6 rounded-lg">
              <div className="flex justify-center mb-4">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  className="text-[#4F1787] text-3xl md:text-4xl"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M448.67 154.45 274.1 68.2a41.1 41.1 0 0 0-36.2 0L63.33 154.45A55.6 55.6 0 0 0 32 204.53v184.61c0 30.88 25.42 56 56.67 56h334.66c31.25 0 56.67-25.12 56.67-56V204.53a55.6 55.6 0 0 0-31.33-50.08zM252.38 96.82a8.22 8.22 0 0 1 7.24 0L429 180.48l-172 85a8.22 8.22 0 0 1-7.24 0L80.35 181.81z"></path>
                </svg>
              </div>
              <a
                href="mailto:Surenatravels@gmail.com"
                className="text-[#4F1787] text-lg md:text-xl font-medium mt-4 md:mt-6 block break-all"
              >
                Surenatravels@gmail.com
              </a>
              <a
                href="mailto:Gunaaa1965@gmail.com"
                className="text-[#4F1787] text-lg md:text-xl font-medium mt-2 md:mt-4 block break-all"
              >
                Gunaaa1965@gmail.com
              </a>
            </div>
            <div className="text-center bg-slate-50 py-6 px-4 md:px-6 rounded-lg md:col-span-2 lg:col-span-1">
              <div className="flex justify-center mb-4">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 384 512"
                  className="text-[#4F1787] text-3xl md:text-4xl"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path>
                </svg>
              </div>
              <a
                href="https://www.google.com/maps/place/No;+83,+Munai+Street,+Batticaloa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4F1787] text-lg md:text-xl font-medium mt-4 md:mt-6 block"
              >
                No. 83, Munai Street, Batticaloa
              </a>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-16 md:mt-24 px-4">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-0">
            <div className="w-full lg:w-1/2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.70535539923!2d81.6965878!3d7.714730599999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afacd5752d97d13%3A0xdd8dc514efe6309a!2s83%20Munai%20St%2C%20Batticaloa%2030000!5e0!3m2!1sen!2slk!4v1724502421896!5m2!1sen!2slk"
                width="100%"
                height="300"
                className="md:h-96 lg:h-[450px]"
                loading="lazy"
              ></iframe>
            </div>
            <div className="w-full lg:w-1/2">
              <div
                className="bg-cover bg-center w-full rounded-sm shadow-xl h-64 md:h-96 lg:h-[450px]"
                style={{ backgroundImage: "url('/surena_big_bus.jpg')" }}
              ></div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
