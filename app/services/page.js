import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <div className="container mx-auto mt-12 md:mt-24 px-4">
          <h1 className="text-[#180161] font-bold text-3xl md:text-4xl lg:text-5xl text-center">
            Our Services
          </h1>
          <p className="text-[#4F1787] font-bold text-2xl md:text-3xl lg:text-4xl text-center mt-8 md:mt-12">
            Reliable Passenger Transport and Parcel Services
          </p>
        </div>
        <div className="container mx-auto mt-12 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm mt-8 md:mt-12 h-64 md:h-80 lg:h-[400px]"
                style={{ backgroundImage: "url('/surena_travels_batticaloa_bus.jpg')" }}
              ></div>
              <h1 className="text-[#4F1787] font-bold text-2xl md:text-3xl lg:text-4xl mt-6 md:mt-8">
                Passenger Transport Service
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-4">
                Surena Travels Pvt Limited offers daily transport services between Batticaloa
                and Colombo. Our fleet of well-maintained buses ensures a smooth and comfortable
                journey for all our passengers. With 22 years of experience, we guarantee safety
                and punctuality on every trip.
              </p>
            </div>
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm mt-8 md:mt-12 h-64 md:h-80 lg:h-[400px]"
                style={{ backgroundImage: "url('/parcel.jpg')" }}
              ></div>
              <h1 className="text-[#4F1787] font-bold text-2xl md:text-3xl lg:text-4xl mt-6 md:mt-8">
                Parcel Services
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-4">
                Need to send a parcel between Batticaloa and Colombo? We provide a reliable and
                efficient parcel service that ensures your items are delivered promptly and
                securely. Contact us for more information on how to send your parcels with
                Surena Travels.
              </p>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-16 md:mt-24 px-4">
          <h1 className="text-[#180161] font-bold text-3xl md:text-4xl lg:text-5xl text-center">
            Comfort and Convenience
          </h1>
        </div>
        <div className="container mx-auto mt-8 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm mt-8 md:mt-12 h-48 md:h-64 lg:h-[300px]"
                style={{ backgroundImage: "url('/inside_surena_bus.jpg')" }}
              ></div>
              <h1 className="text-[#4F1787] font-bold text-2xl md:text-3xl text-center mt-4 md:mt-6">
                Adjustable Seats
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg text-center mt-2">
                Relax in our comfortable, adjustable seats.
              </p>
            </div>
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm mt-8 md:mt-12 h-48 md:h-64 lg:h-[300px]"
                style={{ backgroundImage: "url('/surena_travels_charging_port.jpg')" }}
              ></div>
              <h1 className="text-[#4F1787] font-bold text-2xl md:text-3xl text-center mt-4 md:mt-6">
                USB Charging Ports
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg text-center mt-2">
                Keep your devices charged throughout the journey.
              </p>
            </div>
            <div>
              <div
                className="bg-cover bg-center w-full rounded-sm mt-8 md:mt-12 h-48 md:h-64 lg:h-[300px]"
                style={{ backgroundImage: "url('/water_bottles_surena_bus.jpg')" }}
              ></div>
              <h1 className="text-[#4F1787] font-bold text-2xl md:text-3xl mt-4 md:mt-6 text-center">
                Complimentary Water
              </h1>
              <p className="text-[#4F1787] text-base md:text-lg mt-2 md:mt-4 text-center">
                Stay hydrated with our free water bottles provided to every passenger.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
