"use client";

export default function Product() {
  return (
    <>
      <section
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center bg-center bg-cover"
        style={{
          backgroundImage: "url('/image/pro.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-4 sm:px-6 max-w-2xl md:max-w-3xl">
          <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold leading-relaxed drop-shadow-lg">
            From design to delivery, each product is built to bring you value,
            comfort, and performance that fits your lifestyle.
          </h2>
        </div>
      </section>
    </>
  );
}
