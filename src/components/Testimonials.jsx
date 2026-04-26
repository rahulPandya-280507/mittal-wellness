import testimonials from "../data/testimonials.json";

function Testimonials() {
  return (
    <section className="py-20 px-6 bg-green-50">
      
      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-4xl font-bold mb-4">
          What Our Clients Say
        </h2>

        <p className="text-gray-600 mb-12">
          Real transformations from real people.
        </p>

        <div className="grid md:grid-cols-3 gap-8 ">
          
          {testimonials.map((item, index) => (
            
            <div
              key={index}
              className="p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition duration-300 py-24 px-6 "
            >
            <div className="text-yellow-400 mb-2 ">★★★★★</div>
              <p className="text-gray-700 mb-4 italic">
                “{item.review}”
              </p>

              <h4 className="font-semibold text-green-600">
                — {item.name}
              </h4>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;