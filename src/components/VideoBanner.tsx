"use client";

export default function VideoBanner() {
  return (
    <section className="video-section">
      <video
        className="video-banner"
        src="/video/banner.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </section>
  );
}