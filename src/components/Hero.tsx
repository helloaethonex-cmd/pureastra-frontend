import Image from "next/image";

export default function Hero() {
  return (
    <section>
      <div className="container-fluid">
        <div className="row align-items-center">

          {/* LEFT SIDE */}
          <div className="col-md-6 p-5">
            <h2
              className="mb-3"
              style={{
                color: "#7A4E3A",
                fontWeight: 600,
                fontSize: "32px",
              }}
            >
              Reveal Your Natural Glow
            </h2>

            <p
              className="mb-4"
              style={{
                maxWidth: "400px",
                lineHeight: "1.6",
              }}
            >
              Gentle, natural skincare designed to cleanse,
              nourish, and protect your skin every day.
            </p>

            <button className="explore-btn">
              Explore Collection
            </button>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="col-md-6 p-0">
            <Image
              src="/img/facewash.png"
              alt="product"
              width={700}
              height={600}
              className="w-100"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}