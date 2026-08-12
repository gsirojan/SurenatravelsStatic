import Header from '../components/Header';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <div className="container mx-auto mt-6 md:mt-12 px-4">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-20">
            <div className="w-full lg:w-7/12">
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-80 lg:h-[450px]"
                style={{ backgroundImage: "url('/home_image_surena.png')" }}
              ></div>
            </div>
            <div className="w-full lg:w-5/12 lg:content-center">
              <h1 className="text-[#180161] font-bold text-2xl md:text-3xl lg:text-4xl">
                Welcome to Surena Travels
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg font-medium mt-4">
                Your Trusted Transport Service in Batticaloa
              </p>
              <p className="text-[#180161] text-base md:text-lg font-medium mt-6 md:mt-8">
                For over 22 years, Surena Travels has been the leading passenger transport
                service connecting Batticaloa and Colombo. With our experienced drivers,
                comfortable buses, and commitment to safety, we ensure every journey is a
                pleasant one.
              </p>
              <a href="/about-us">
                <button className="rounded-full bg-[#4F1787] text-white text-base md:text-lg px-6 md:px-9 py-2 mt-4 font-semibold">
                  See More
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto mt-16 md:mt-24 px-4">
          <h1 className="text-[#180161] font-bold text-3xl md:text-4xl lg:text-5xl text-center">
            Why Choose Surena Travels?
          </h1>
        </div>

        <div className="container mx-auto mt-12 md:mt-20 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-72 lg:h-[300px]"
                style={{ backgroundImage: "url('/surena_bus_driver_seat.jpg')" }}
              ></div>
              <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-[#4F1787] mt-4 md:mt-6">
                Experienced Drivers
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2">
                Our drivers have decades of experience, ensuring safe travels.
              </p>
            </div>
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-72 lg:h-[300px]"
                style={{ backgroundImage: "url('/inside_surena_bus_2.jpg')" }}
              ></div>
              <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-[#4F1787] mt-4 md:mt-6">
                Comfortable Seating
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2">
                Enjoy rear and sideway adjustable seats for a relaxed journey.
              </p>
            </div>
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-72 lg:h-[300px]"
                style={{ backgroundImage: "url('/surena_travels_charging_port.jpg')" }}
              ></div>
              <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-[#4F1787] mt-4 md:mt-6">
                Onboard Amenities
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2">
                USB charging ports and complimentary water bottles for your convenience.
              </p>
            </div>
            <div className="md:mt-8 lg:mt-12">
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-72 lg:h-[300px]"
                style={{ backgroundImage: "url('/parcel.jpg')" }}
              ></div>
              <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-[#4F1787] mt-4 md:mt-6">
                Parcel Services
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2">
                Reliable parcel delivery between Batticaloa and Colombo.
              </p>
            </div>
            <div className="md:mt-8 lg:mt-12">
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-72 lg:h-[300px]"
                style={{ backgroundImage: "url('/friendly.jpg')" }}
              ></div>
              <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-[#4F1787] mt-4 md:mt-6">
                Friendly Service
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2">
                Our staff is dedicated to making your journey as comfortable as possible.
              </p>
            </div>
            <div className="md:mt-8 lg:mt-12">
              <div
                className="bg-cover bg-center w-full rounded-sm h-64 md:h-72 lg:h-[300px]"
                style={{ backgroundImage: "url('/open.avif')" }}
              ></div>
              <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl text-[#4F1787] mt-4 md:mt-6">
                Open 7 Days a Week
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2">
                We&apos;re here to serve you every day of the week.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#4F1787] py-12 md:py-20 mt-16 md:mt-24">
          <div className="container mx-auto px-4">
            <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold text-center">
              Book Your Journey Today!
            </h1>
            <p className="text-white text-center text-base md:text-lg mt-6 md:mt-8 max-w-4xl mx-auto">
              Whether you&apos;re traveling from Batticaloa to Colombo or vice versa, trust
              Surena Travels to get you there safely and comfortably. Book your seat today and
              experience the best in passenger transport services.
            </p>
            <div className="flex justify-center mt-6">
              <a href="/contact">
                <button className="rounded-full bg-white text-[#4F1787] px-6 md:px-9 py-2 font-bold text-lg md:text-xl">
                  Book Now
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="container mx-auto mt-16 md:mt-24 px-4">
          <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-[#4F1787] mt-6">
            Surena Travels
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8 md:mt-12">
            {[
              'batticaloa_bus_evening_time.jpg',
              'surena_bus_front_image.jpg',
              'surena_bus_front_side.jpg',
              'surena_bus_image.jpg',
              'surena_bus_infront_of_office.jpg',
              'surena_bus_side_image_2.jpg',
              'surena_evening_bus.jpg',
              'surena_izuzu_bus.jpg',
              'surena_travels_mini_bus.jpg',
            ].map((img) => (
              <div
                key={img}
                className="bg-cover bg-center w-full rounded-sm h-48 md:h-64 lg:h-[300px]"
                style={{ backgroundImage: `url('/${img}')` }}
              ></div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
