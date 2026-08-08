"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PLAYLIST = [
  { name: "Porsche Taycan", src: "/videos/taycan.mp4.mp4" },
  { name: "Porsche 911", src: "/videos/911.mp4.mp4" },
  { name: "Porsche Cayenne", src: "/videos/cayenne.mp4.mp4" },
  { name: "Porsche Panamera", src: "/videos/panamera.mp4.mp4" },
];

export default function LuxuryVideoExperience() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const clientName = "Fahad Khan";
  const clientPhone = "03497639547";
  const whatsappNumber = "923497639547";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    model: PLAYLIST[0].name,
    message: "",
  });

  const handleVideoEnd = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % PLAYLIST.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText =
      "Hi " +
      clientName +
      "! I want to book a Test Drive.\nName: " +
      formData.name +
      "\nEmail: " +
      formData.email +
      "\nModel: " +
      formData.model +
      "\nMessage: " +
      formData.message;

    const encodedText = encodeURIComponent(waText);

    setSubmitted(true);

    setTimeout(() => {
      window.open("https://wa.me/" + whatsappNumber + "?text=" + encodedText, "_blank");
      setShowModal(false);
      setSubmitted(false);
    }, 1000);
  };

  return (
    <section className="relative flex h-[100vh] w-full items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover opacity-60 transition-opacity duration-700"
        onEnded={handleVideoEnd}
        autoPlay
        muted
        playsInline
        preload="auto"
      >
        <source src={PLAYLIST[currentIndex].src} type="video/mp4" />
      </video>

      {/* Model Navigation Bar */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex gap-3 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
        {PLAYLIST.map((car, idx) => (
          <button
            key={car.name}
            onClick={() => setCurrentIndex(idx)}
            className={
              "text-xs uppercase tracking-wider transition-all px-3 py-1 rounded-full " +
              (idx === currentIndex
                ? "bg-red-600 text-white font-bold"
                : "text-gray-400 hover:text-white")
            }
          >
            {car.name.replace("Porsche ", "")}
          </button>
        ))}
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm tracking-widest text-red-500 uppercase font-semibold mb-2">
              Featured Model
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider uppercase mb-2">
              {PLAYLIST[currentIndex].name}
            </h1>
          </motion.div>
        </AnimatePresence>

        <p className="text-xs md:text-sm tracking-widest text-gray-300 uppercase mb-8">
          Curated by {clientName}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => {
              setFormData((prev) => ({ ...prev, model: PLAYLIST[currentIndex].name }));
              setShowModal(true);
            }}
            className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full tracking-wider transition-all shadow-lg hover:scale-105"
          >
            BOOK A TEST DRIVE
          </button>
          <a
            href={"tel:" + clientPhone}
            className="px-8 py-4 border border-white/40 hover:bg-white hover:text-black font-semibold rounded-full tracking-wider transition-all backdrop-blur-sm"
          >
            CALL: {clientName} ({clientPhone})
          </a>
        </div>
      </div>

      {/* Booking Form Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl max-w-md w-full relative text-left shadow-2xl"
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>

            <h3 className="text-2xl font-bold mb-1 text-white">Reserve Your Drive</h3>
            <p className="text-sm text-gray-400 mb-6">
              Contact {clientName} to schedule a private viewing.
            </p>

            {submitted ? (
              <div className="py-8 text-center text-green-400 font-medium">
                ✓ Opening WhatsApp to connect with {clientName}...
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm focus:outline-none focus:border-red-500 text-white"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm focus:outline-none focus:border-red-500 text-white"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">
                    Select Model
                  </label>
                  <select
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm focus:outline-none focus:border-red-500 text-white"
                  >
                    {PLAYLIST.map((car) => (
                      <option key={car.name} value={car.name}>
                        {car.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Preferred date or special requests..."
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm focus:outline-none focus:border-red-500 text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all mt-4"
                >
                  Send Request to {clientName}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}