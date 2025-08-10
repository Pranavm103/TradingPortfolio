function VideoSection() {
  return (
    <section className="relative h-[500px] flex items-center justify-center text-white">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/vss.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text Content */}
      <div className="relative z-10 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold">
          Live Market Movements
        </h2>
        <p className="mt-3 max-w-xl mx-auto text-lg opacity-90">
          Watch candlestick patterns and market trends in real-time for better
          decision-making.
        </p>
      </div>
    </section>
  );
}

export default VideoSection;
