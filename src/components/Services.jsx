import services from "../data/services.json";

function Services() {
  return (
    <section className="py-20 px-6 bg-white">
      
      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-4xl font-bold mb-4">
          Our Services
        </h2>

        <p className="text-gray-600 mb-12">
          We provide personalized solutions to help you achieve your health goals.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 py-24 px-6 bg-green-50"
            >
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Services;