"use client";

export default function GlowRoutine() {
  const steps = [
    {
      title: "Refresh",
      desc: "Start your day by cleansing your face to remove overnight oil and toxins",
      img: "/img/routine-1.png",
    },
    {
      title: "Tone",
      desc: "Apply a natural toner to shrink pores and restore pH balance",
      img: "/img/routine-2.png",
    },
    {
      title: "Nourish",
      desc: "Use a lightweight serum or essence packed with natural extracts",
      img: "/img/routine-3.png",
    },
    {
      title: "Moisturize",
      desc: "Keep your skin hydrated and smooth with a moisturizer",
      img: "/img/routine-4.png",
    },
    {
      title: "Shield",
      desc: "Apply sunscreen to protect from sun damage and pollution",
      img: "/img/routine-5.png",
    },
  ];

  return (
    <section className="glow-routine">
      <h2 className="routine-title">Your Daily Organic Glow Routine</h2>

      <div className="timeline">
        {steps.map((step, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div key={index} className="timeline-row">

              {/* LEFT SIDE */}
              <div className="timeline-col">
                {isLeft ? (
                  <img src={step.img} alt={step.title} />
                ) : (
                  <div className="text">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                )}
              </div>

              {/* CENTER DOT */}
              <div className="timeline-center"></div>

              {/* RIGHT SIDE */}
              <div className="timeline-col">
                {isLeft ? (
                  <div className="text">
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </div>
                ) : (
                  <img src={step.img} alt={step.title} />
                )}
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
}