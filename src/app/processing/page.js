"use client";
export default function Processing() {
  const services = [
    {
      title: "Quality Control",
      description:
        "DCS has a professional quality control team where all products undergo a rigorous inspection to ensure best quality to the clients",
      img: "/image/team-1.jpg",
    },
    {
      title: "Manufacturing Unit",
      description:
        "DCS has skilled, professional and experienced workforce associated with our group since many years.",
      img: "/image/team-2.jpg",
    },
    {
      title: "Inventory Control",
      description:
        "At DCS we maintain the inventory at desired levels keeping in view the best economic interest of an organisation.",
      img: "/image/team-3.jpg",
    },
    {
      title: "Packaging",
      description:
        "All the consignment will have export worthy packing to ensure that the product delivered to the buyer in safe and best condition.",
      img: "/image/team-4.jpg",
    },
    {
      title: "Labeling & Material Dispatch",
      description:
        "An effective labeling and marking is being done to ensure that every box reaches the buyer without any hindrances.",
      img: "/image/team-5.jpg",
    },
    {
      title: "Prompt Delivery",
      description:
        "Prompt shipment by Air & By Sea within the stipulated time with effective tracking details.",
      img: "/image/team-6.jpg",
    },
  ];

  const processSteps = [
    {
      step: "Step 1",
      title: "Processing & Sorting",
      description:
        "Every product is carefully processed and sorted according to international quality standards.",
      img: "/image/processing.png",
    },
    {
      step: "Step 2",
      title: "Packaging",
      description:
        "Goods are packed in strong, export-worthy packaging that ensures safety during transit.",
      img: "/image/packaging.png",
    },
    {
      step: "Step 3",
      title: "Labeling & Marking",
      description:
        "Each consignment is labeled and marked clearly to ensure smooth customs clearance and tracking.",
      img: "/image/labelling.png",
    },
    {
      step: "Step 4",
      title: "Export Ready",
      description:
        "The consignment is made fully export-ready with documentation and compliance for global delivery.",
      img: "/image/export.png",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/head.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            Excellence in warehouse management, premium packaging, and export
            processing — ensuring every product meets global standards with
            unmatched quality.
          </h2>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-14 px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-14">
          Our Quality Services
        </h2>

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
              >
                {/* Image */}
                <div className="w-full h-60 overflow-hidden relative group">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-contain transform group-hover:scale-110 group-hover:rotate-2 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processing Flow Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#1a2a5a] mb-14">
          Processing & Export Workflow
        </h2>

        <div className="max-w-6xl mx-auto space-y-12">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="md:w-1/2">
                <img
                  src={step.img}
                  alt={step.title}
                  className="rounded-2xl shadow-md w-full h-72 object-cover"
                />
              </div>

              {/* Content */}
              <div className="md:w-1/2">
                <span className="text-sm font-bold text-blue-900">
                  {step.step}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mt-2 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
