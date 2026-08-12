import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function AboutUsPage() {
  return (
    <>
      <Header />
      <main>
        <div className="container mx-auto mt-12 md:mt-24 px-4">
          <h1 className="text-[#180161] font-bold text-3xl md:text-4xl lg:text-5xl text-center">
            About Us
          </h1>
        </div>
        <div className="container mx-auto mt-8 px-4">
          <h1 className="text-[#4F1787] font-bold text-2xl md:text-3xl lg:text-4xl text-center mt-8 md:mt-12">
            Surena Travels Pvt Limited | 22 Years of Excellence
          </h1>
          <p className="text-[#4F1787] text-base md:text-lg text-center font-medium mt-6 max-w-4xl mx-auto">
            Founded in 2002 by Desha Abimani Mylvaganam Gunaratnasamy JP, Surena Travels Pvt
            Limited has been dedicated to providing top-notch passenger transport services for
            over two decades. Our journey began with a vision to connect Batticaloa and Colombo
            with safe, reliable, and comfortable transportation. Today, we have become a trusted
            name in the industry, known for our commitment to customer satisfaction and our
            experienced team.
          </p>
          <div
            className="bg-cover bg-center w-full rounded-sm mt-12 md:mt-20 h-64 md:h-96 lg:h-[550px]"
            style={{ backgroundImage: "url('/surena_bus_side_image.jpg')" }}
          ></div>
        </div>
        <div className="container mx-auto mt-12 md:mt-20 px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-1/2 lg:content-center">
              <h1 className="text-[#4F1787] font-bold text-3xl md:text-4xl lg:text-5xl mt-8 md:mt-12">
                Our Mission
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg font-medium mt-6 md:mt-12">
                To provide safe, reliable, and comfortable transportation services that meet the
                needs of our passengers. We strive to maintain the highest standards in the
                industry, ensuring that every journey with Surena Travels is a pleasant
                experience.
              </p>
            </div>
            <div className="w-full lg:w-1/2">
              <div
                className="bg-cover bg-center w-full rounded-sm mt-6 lg:mt-8 h-64 md:h-80 lg:h-[450px]"
                style={{ backgroundImage: "url('/surena_bus_front_side.jpg')" }}
              ></div>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-12 md:mt-20 px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-20">
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <div
                className="bg-cover bg-center w-full rounded-sm mt-6 lg:mt-8 h-64 md:h-80 lg:h-[450px]"
                style={{ backgroundImage: "url('/surena_bus_image.jpg')" }}
              ></div>
            </div>
            <div className="w-full lg:w-1/2 lg:content-center order-1 lg:order-2">
              <h1 className="text-[#4F1787] font-bold text-3xl md:text-4xl lg:text-5xl mt-8 md:mt-12">
                Our Vision
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg font-medium mt-6 md:mt-12">
                To be the leading passenger transport service in Sri Lanka, known for our
                dedication to safety, comfort, and customer service.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
