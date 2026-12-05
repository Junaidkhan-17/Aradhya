
import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Play } from "lucide-react";
import "./Trending.css";

import video1 from "../../../assets/video/video1.mp4";
import video2 from "../../../assets/video/video2.mp4";
import video3 from "../../../assets/video/video3.mp4";
import video4 from "../../../assets/video/video4.mp4";
import video5 from "../../../assets/video/video5.mp4";
import video6 from "../../../assets/video/video6.mp4";
import video7 from "../../../assets/video/video7.mp4";
import video8 from "../../../assets/video/video8.mp4";
import video9 from "../../../assets/video/video9.mp4";

const trendingVideos = [
  { id: 1, video: video1 },
  { id: 2, video: video2 },
  { id: 3, video: video3 },
  { id: 4, video: video4 },
  { id: 5, video: video5 },
  { id: 6, video: video6 },
  { id: 7, video: video7 },
  { id: 8, video: video8 },
  { id: 9, video: video9 },
];

const TrendingCard = ({ item, onClick }) => {
  const videoRef = useRef(null);

  const handleVideoHover = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleVideoLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="aradhya-trending__card"
      onMouseEnter={handleVideoHover}
      onMouseLeave={handleVideoLeave}
      onClick={() => onClick(item.video)}
    >
      <div className="aradhya-trending__video-wrapper">
        <video
          ref={videoRef}
          src={item.video}
          muted
          loop
          playsInline
          preload="metadata"
          className="aradhya-trending__video"
        />

        {/* PLAY OVERLAY */}

        <div className="aradhya-trending__overlay">
          <div className="aradhya-trending__play-icon">
            <Play size={24} fill="currentColor" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Trending = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  const modalVideoRef = useRef(null);

  /* ================================
     MODAL ESCAPE KEY
  ================================ */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* ================================
     MODAL VIDEO AUTOPLAY
  ================================ */

  useEffect(() => {
    if (activeVideo && modalVideoRef.current) {
      modalVideoRef.current.play().catch(() => {});
    }
  }, [activeVideo]);

  /* ================================
     OPEN VIDEO MODAL
  ================================ */

  const handleOpenVideo = (video) => {
    setActiveVideo(video);
  };

  /* ================================
     CLOSE VIDEO MODAL
  ================================ */

  const handleCloseVideo = () => {
    setActiveVideo(null);
  };

  return (
    <section className="aradhya-trending" id="trending">
      <div className="aradhya-trending__container">

        {/* SECTION HEADING */}

        <motion.div
          className="aradhya-trending__heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="aradhya-trending__line"></span>

          <h2>Trending Now</h2>

          <span className="aradhya-trending__line"></span>
        </motion.div>

        {/* VIDEO SLIDER */}

        <div className="aradhya-trending__slider">
          <div className="aradhya-trending__track">

            {/* FIRST SET */}

            <div className="aradhya-trending__group">
              {trendingVideos.map((item) => (
                <TrendingCard
                  key={`first-${item.id}`}
                  item={item}
                  onClick={handleOpenVideo}
                />
              ))}
            </div>

            {/* DUPLICATE SET FOR INFINITE SLIDER */}

            <div
              className="aradhya-trending__group"
              aria-hidden="true"
            >
              {trendingVideos.map((item) => (
                <TrendingCard
                  key={`second-${item.id}`}
                  item={item}
                  onClick={handleOpenVideo}
                />
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ================================
          VIDEO POPUP
      ================================ */}

      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="aradhya-trending__modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleCloseVideo}
          >
            <motion.div
              className="aradhya-trending__modal-content"
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => event.stopPropagation()}
            >
              {/* CLOSE BUTTON */}

              <button
                className="aradhya-trending__modal-close"
                onClick={handleCloseVideo}
                aria-label="Close video"
              >
                <X size={24} />
              </button>

              {/* MODAL VIDEO */}

              <video
                ref={modalVideoRef}
                src={activeVideo}
                controls
                autoPlay
                playsInline
                className="aradhya-trending__modal-video"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Trending;
