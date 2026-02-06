'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function ValentineProposal() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [floatingHearts, setFloatingHearts] = useState([]);
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    // Generate floating hearts for background
    const hearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5,
      size: 20 + Math.random() * 30,
    }));
    setFloatingHearts(hearts);
  }, []);

  const handleEnvelopeClick = () => {
    setIsEnvelopeOpen(true);
    setTimeout(() => {
      setShowQuestion(true);
    }, 800);
  };

  const handleNoHover = (e) => {
    if (answered) return;
    
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    
    // Add padding to keep button visible and away from edges
    const padding = 60;
    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;
    
    let newX, newY;
    let attempts = 0;
    const minDistance = 150; // Minimum distance to move
    
    do {
      newX = padding + Math.random() * (maxX - padding);
      newY = padding + Math.random() * (maxY - padding);
      attempts++;
    } while (
      attempts < 10 && 
      (Math.abs(newX - rect.left) < minDistance || Math.abs(newY - rect.top) < minDistance)
    );
    
    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    setAnswered(true);
    
    // Create confetti
    const newConfetti = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      rotation: Math.random() * 360,
      color: ['#ff69b4', '#ff1493', '#ff85c1', '#ffc0cb', '#ff4da6'][Math.floor(Math.random() * 5)],
    }));
    setConfetti(newConfetti);
  };

  const handleClose = () => {
    setIsEnvelopeOpen(false);
    setShowQuestion(false);
    setAnswered(false);
    setConfetti([]);
    setNoButtonPosition({ x: 0, y: 0 });
  };

  return (
    <div className="valentine-container">
      {/* Floating Hearts Background */}
      <div className="floating-hearts-container">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
              fontSize: `${heart.size}px`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Confetti */}
      {answered && (
        <div className="confetti-container">
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="confetti-piece"
              style={{
                left: `${piece.left}%`,
                animationDelay: `${piece.delay}s`,
                transform: `rotate(${piece.rotation}deg)`,
                backgroundColor: piece.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Main Content */}
      {!isEnvelopeOpen ? (
        <div className="envelope-container" onClick={handleEnvelopeClick}>
          <div className="hello-kitty-envelope">
            <div className="kitty-face">
              <div className="kitty-ears">
                <div className="ear left-ear"></div>
                <div className="ear right-ear"></div>
              </div>
              <div className="kitty-head">
                <div className="kitty-eyes">
                  <div className="eye left-eye"></div>
                  <div className="eye right-eye"></div>
                </div>
                <div className="kitty-nose"></div>
                <div className="kitty-whiskers">
                  <div className="whisker w1"></div>
                  <div className="whisker w2"></div>
                  <div className="whisker w3"></div>
                  <div className="whisker w4"></div>
                  <div className="whisker w5"></div>
                  <div className="whisker w6"></div>
                </div>
                <div className="kitty-bow">
                  <div className="bow-left"></div>
                  <div className="bow-center"></div>
                  <div className="bow-right"></div>
                </div>
              </div>
            </div>
            <div className="envelope">
              <div className="envelope-flap"></div>
              <div className="envelope-body"></div>
            </div>
          </div>
          <div className="tap-text">
            <Sparkles className="sparkle-icon" />
            Tap to Open
            <Sparkles className="sparkle-icon" />
          </div>
        </div>
      ) : (
        <div className={`question-container ${showQuestion ? 'show' : ''}`}>
          {!answered ? (
            <>
              <h1 className="question-title">
                Will you be my Valentine Chotu?
              </h1>
              <div className="mini-kitty">
                <div className="mini-kitty-face">
                  <div className="mini-ear mini-left-ear"></div>
                  <div className="mini-ear mini-right-ear"></div>
                  <div className="mini-eyes">
                    <div className="mini-eye"></div>
                    <div className="mini-eye"></div>
                  </div>
                  <div className="mini-nose"></div>
                  <div className="mini-bow">
                    <div className="mini-bow-dot"></div>
                  </div>
                </div>
              </div>
              <div className="button-container">
                <button className="yes-button" onClick={handleYesClick}>
                  <Heart className="heart-icon" fill="currentColor" />
                  Yes!
                </button>
                <button
                  className="no-button"
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  onClick={handleNoHover}
                  style={{
                    position: noButtonPosition.x ? 'fixed' : 'relative',
                    left: noButtonPosition.x ? `${noButtonPosition.x}px` : 'auto',
                    top: noButtonPosition.y ? `${noButtonPosition.y}px` : 'auto',
                  }}
                >
                  No
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="success-message">
                <h1 className="celebration-title">
                  💕 Yay! I knew it! 💕
                </h1>
                <div className="happy-kitty">
                  <div className="happy-kitty-face">
                    <div className="happy-ear happy-left-ear"></div>
                    <div className="happy-ear happy-right-ear"></div>
                    <div className="happy-eyes">
                      <div className="happy-eye">^</div>
                      <div className="happy-eye">^</div>
                    </div>
                    <div className="happy-nose"></div>
                    <div className="happy-bow">
                      <div className="happy-bow-dot"></div>
                    </div>
                  </div>
                </div>
                <p className="love-message">
                  You&apos;ve made me the happiest! ❤️
                </p>
                <button className="close-button" onClick={handleClose}>
                  Close Envelope
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .valentine-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffc3e1 0%, #ff9ec4 25%, #ffb3d9 50%, #ffc9e6 75%, #ffd4ed 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Quicksand', sans-serif;
          overflow: hidden;
          position: relative;
        }

        /* Floating Hearts */
        .floating-hearts-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .floating-heart {
          position: absolute;
          color: rgba(255, 105, 180, 0.3);
          animation: floatUp 10s infinite ease-in-out;
          text-shadow: 0 0 10px rgba(255, 105, 180, 0.5);
        }

        @keyframes floatUp {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        /* Confetti */
        .confetti-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1000;
        }

        .confetti-piece {
          position: absolute;
          width: 10px;
          height: 10px;
          top: -10px;
          animation: confettiFall 3s ease-out forwards;
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotateZ(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotateZ(720deg);
            opacity: 0;
          }
        }

        /* Envelope Container */
        .envelope-container {
          text-align: center;
          cursor: pointer;
          z-index: 10;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .hello-kitty-envelope {
          position: relative;
          margin-bottom: 30px;
        }

        /* Hello Kitty Face */
        .kitty-face {
          position: relative;
          margin-bottom: -40px;
          z-index: 2;
        }

        .kitty-ears {
          display: flex;
          justify-content: space-between;
          width: 180px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .ear {
          width: 60px;
          height: 70px;
          background: white;
          border-radius: 50% 50% 0 0;
          border: 3px solid #333;
        }

        .left-ear {
          transform: rotate(-15deg);
        }

        .right-ear {
          transform: rotate(15deg);
        }

        .kitty-head {
          width: 200px;
          height: 180px;
          background: white;
          border-radius: 50%;
          border: 4px solid #333;
          position: relative;
          margin: -20px auto 0;
          z-index: 2;
        }

        .kitty-eyes {
          display: flex;
          justify-content: center;
          gap: 50px;
          padding-top: 50px;
        }

        .eye {
          width: 12px;
          height: 12px;
          background: #333;
          border-radius: 50%;
        }

        .kitty-nose {
          width: 20px;
          height: 15px;
          background: #FFD700;
          border-radius: 0 0 50% 50%;
          margin: 15px auto;
          border: 2px solid #333;
          border-top: none;
        }

        .kitty-whiskers {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }

        .whisker {
          position: absolute;
          width: 40px;
          height: 2px;
          background: #333;
        }

        .w1 {
          left: -35px;
          top: 70px;
          transform: rotate(-10deg);
        }

        .w2 {
          left: -35px;
          top: 80px;
          transform: rotate(0deg);
        }

        .w3 {
          left: -35px;
          top: 90px;
          transform: rotate(10deg);
        }

        .w4 {
          right: -35px;
          top: 70px;
          transform: rotate(10deg);
        }

        .w5 {
          right: -35px;
          top: 80px;
          transform: rotate(0deg);
        }

        .w6 {
          right: -35px;
          top: 90px;
          transform: rotate(-10deg);
        }

        .kitty-bow {
          position: absolute;
          top: -15px;
          left: 110px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .bow-left, .bow-right {
          width: 30px;
          height: 30px;
          background: #ff1493;
          border-radius: 50%;
          border: 2px solid #333;
        }

        .bow-center {
          width: 15px;
          height: 15px;
          background: #ff1493;
          border: 2px solid #333;
          border-radius: 3px;
        }

        /* Envelope */
        .envelope {
          position: relative;
          width: 300px;
          height: 200px;
          margin: 0 auto;
        }

        .envelope-body {
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, #fff 0%, #ffe6f0 100%);
          border: 4px solid #333;
          border-radius: 10px;
          position: relative;
          box-shadow: 0 10px 30px rgba(255, 20, 147, 0.3);
        }

        .envelope-body::before {
          content: '💌';
          position: absolute;
          font-size: 80px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: heartbeat 1.5s ease-in-out infinite;
        }

        @keyframes heartbeat {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
          }
        }

        .envelope-flap {
          width: 100%;
          height: 100px;
          background: linear-gradient(to bottom, #ffb3d9 0%, #ffc9e6 100%);
          border: 4px solid #333;
          border-bottom: none;
          position: absolute;
          top: 0;
          left: 0;
          transform-origin: top;
          clip-path: polygon(0 0, 50% 60%, 100% 0);
          z-index: 3;
          box-shadow: 0 5px 15px rgba(255, 20, 147, 0.2);
        }

        .tap-text {
          font-family: 'Pacifico', cursive;
          font-size: 2rem;
          color: #ff1493;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          text-shadow: 2px 2px 4px rgba(255, 255, 255, 0.8);
          animation: bounce 1s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .sparkle-icon {
          animation: spin 3s linear infinite;
          color: #FFD700;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        /* Question Container */
        .question-container {
          text-align: center;
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          z-index: 10;
        }

        .question-container.show {
          opacity: 1;
          transform: scale(1);
        }

        .question-title {
          font-family: 'Pacifico', cursive;
          font-size: 3.5rem;
          color: #fff;
          text-shadow: 3px 3px 6px rgba(255, 20, 147, 0.6);
          margin-bottom: 40px;
          animation: fadeInDown 1s ease-out;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Mini Kitty */
        .mini-kitty {
          margin-bottom: 40px;
          animation: fadeInScale 1s ease-out 0.3s backwards;
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .mini-kitty-face {
          width: 100px;
          height: 100px;
          background: white;
          border-radius: 50%;
          border: 3px solid #333;
          position: relative;
          margin: 0 auto;
        }

        .mini-ear {
          width: 25px;
          height: 30px;
          background: white;
          border: 2px solid #333;
          border-radius: 50% 50% 0 0;
          position: absolute;
          top: -15px;
        }

        .mini-left-ear {
          left: 10px;
          transform: rotate(-15deg);
        }

        .mini-right-ear {
          right: 10px;
          transform: rotate(15deg);
        }

        .mini-eyes {
          display: flex;
          justify-content: center;
          gap: 20px;
          padding-top: 30px;
        }

        .mini-eye {
          width: 8px;
          height: 8px;
          background: #333;
          border-radius: 50%;
        }

        .mini-nose {
          width: 10px;
          height: 8px;
          background: #FFD700;
          border-radius: 0 0 50% 50%;
          margin: 8px auto;
          border: 2px solid #333;
          border-top: none;
        }

        .mini-bow {
          position: absolute;
          top: -10px;
          right: 15px;
          width: 20px;
          height: 20px;
          background: #ff1493;
          border: 2px solid #333;
          border-radius: 50%;
        }

        .mini-bow-dot {
          width: 8px;
          height: 8px;
          background: #333;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        /* Buttons */
        .button-container {
          display: flex;
          gap: 30px;
          justify-content: center;
          align-items: center;
          animation: fadeInUp 1s ease-out 0.6s backwards;
          position: relative;
          min-height: 80px;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .yes-button, .no-button {
          font-family: 'Quicksand', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          padding: 20px 50px;
          border: 4px solid #333;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        .yes-button {
          background: linear-gradient(135deg, #ff1493, #ff69b4);
          color: white;
          position: relative;
          z-index: 10;
        }

        .yes-button:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 25px rgba(255, 20, 147, 0.5);
        }

        .yes-button:active {
          transform: scale(1.05);
        }

        .no-button {
          background: linear-gradient(135deg, #ddd, #f0f0f0);
          color: #666;
          transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          position: relative;
          z-index: 5;
        }

        .no-button:hover {
          transform: scale(0.9);
        }

        .heart-icon {
          animation: heartPulse 1s ease-in-out infinite;
        }

        @keyframes heartPulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.2);
          }
        }

        /* Success Message */
        .success-message {
          animation: successAppear 1s ease-out;
        }

        @keyframes successAppear {
          from {
            opacity: 0;
            transform: scale(0.5) rotate(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .celebration-title {
          font-family: 'Pacifico', cursive;
          font-size: 4rem;
          color: #fff;
          text-shadow: 3px 3px 6px rgba(255, 20, 147, 0.6);
          margin-bottom: 30px;
          animation: rainbow 3s ease-in-out infinite;
        }

        @keyframes rainbow {
          0%, 100% {
            color: #ff1493;
          }
          33% {
            color: #ff69b4;
          }
          66% {
            color: #ffc0cb;
          }
        }

        /* Happy Kitty */
        .happy-kitty {
          margin: 30px 0;
          animation: jump 0.6s ease-in-out infinite;
        }

        @keyframes jump {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .happy-kitty-face {
          width: 120px;
          height: 120px;
          background: white;
          border-radius: 50%;
          border: 4px solid #333;
          position: relative;
          margin: 0 auto;
        }

        .happy-ear {
          width: 30px;
          height: 35px;
          background: white;
          border: 3px solid #333;
          border-radius: 50% 50% 0 0;
          position: absolute;
          top: -18px;
        }

        .happy-left-ear {
          left: 15px;
          transform: rotate(-15deg);
        }

        .happy-right-ear {
          right: 15px;
          transform: rotate(15deg);
        }

        .happy-eyes {
          display: flex;
          justify-content: center;
          gap: 25px;
          padding-top: 35px;
        }

        .happy-eye {
          font-size: 24px;
          font-weight: bold;
          color: #333;
        }

        .happy-nose {
          width: 12px;
          height: 10px;
          background: #FFD700;
          border-radius: 0 0 50% 50%;
          margin: 10px auto;
          border: 2px solid #333;
          border-top: none;
        }

        .happy-bow {
          position: absolute;
          top: -12px;
          right: 20px;
          width: 25px;
          height: 25px;
          background: #ff1493;
          border: 3px solid #333;
          border-radius: 50%;
        }

        .happy-bow-dot {
          width: 10px;
          height: 10px;
          background: #333;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .love-message {
          font-family: 'Quicksand', sans-serif;
          font-size: 1.8rem;
          color: #fff;
          text-shadow: 2px 2px 4px rgba(255, 20, 147, 0.4);
          margin: 30px 0;
          font-weight: 600;
        }

        .close-button {
          font-family: 'Quicksand', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          padding: 18px 45px;
          background: linear-gradient(135deg, #fff, #ffe6f0);
          color: #ff1493;
          border: 4px solid #333;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
          margin-top: 20px;
        }

        .close-button:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(255, 20, 147, 0.3);
        }

        .close-button:active {
          transform: scale(1);
        }

        /* Responsive Design - Mobile First */
        
        /* Small Mobile Devices (320px - 480px) */
        @media (max-width: 480px) {
          .valentine-container {
            padding: 20px 10px;
          }

          /* Envelope Section */
          .kitty-ears {
            width: 120px;
          }

          .ear {
            width: 40px;
            height: 50px;
            border: 2px solid #333;
          }

          .kitty-head {
            width: 140px;
            height: 130px;
            border: 3px solid #333;
          }

          .kitty-eyes {
            gap: 35px;
            padding-top: 35px;
          }

          .eye {
            width: 10px;
            height: 10px;
          }

          .kitty-nose {
            width: 15px;
            height: 12px;
          }

          .whisker {
            width: 30px;
          }

          .w1, .w2, .w3 {
            left: -25px;
          }

          .w4, .w5, .w6 {
            right: -25px;
          }

          .kitty-bow {
            left: 80px;
            top: -12px;
          }

          .bow-left, .bow-right {
            width: 22px;
            height: 22px;
          }

          .bow-center {
            width: 12px;
            height: 12px;
          }

          .envelope {
            width: 200px;
            height: 140px;
          }

          .envelope-body::before {
            font-size: 50px;
          }

          .tap-text {
            font-size: 1.3rem;
            gap: 10px;
          }

          .sparkle-icon {
            width: 20px;
            height: 20px;
          }

          /* Question Section */
          .question-title {
            font-size: 2rem;
            margin-bottom: 30px;
            padding: 0 10px;
            line-height: 1.2;
          }

          .mini-kitty-face {
            width: 80px;
            height: 80px;
            border: 2px solid #333;
          }

          .mini-ear {
            width: 20px;
            height: 25px;
          }

          .mini-eyes {
            gap: 15px;
            padding-top: 22px;
          }

          .mini-eye {
            width: 6px;
            height: 6px;
          }

          .mini-nose {
            width: 8px;
            height: 6px;
          }

          .mini-bow {
            width: 15px;
            height: 15px;
            right: 12px;
          }

          .mini-bow-dot {
            width: 6px;
            height: 6px;
          }

          /* Buttons */
          .button-container {
            flex-direction: column;
            gap: 20px;
            min-height: 160px;
            position: relative;
            z-index: 100;
          }

          .yes-button, .no-button {
            font-size: 1.1rem;
            padding: 15px 40px;
            border: 3px solid #333;
            width: 200px;
            justify-content: center;
          }

          .yes-button {
            position: relative;
            z-index: 102;
          }

          .no-button {
            position: relative;
            z-index: 101;
          }

          .no-button[style*="fixed"] {
            position: fixed !important;
            z-index: 101;
          }

          /* Success Section */
          .celebration-title {
            font-size: 2.2rem;
            margin-bottom: 20px;
            padding: 0 10px;
            line-height: 1.2;
          }

          .happy-kitty-face {
            width: 90px;
            height: 90px;
            border: 3px solid #333;
          }

          .happy-ear {
            width: 22px;
            height: 28px;
            border: 2px solid #333;
          }

          .happy-eyes {
            gap: 18px;
            padding-top: 25px;
          }

          .happy-eye {
            font-size: 18px;
          }

          .happy-nose {
            width: 10px;
            height: 8px;
          }

          .happy-bow {
            width: 20px;
            height: 20px;
            top: -10px;
            right: 15px;
          }

          .happy-bow-dot {
            width: 8px;
            height: 8px;
          }

          .love-message {
            font-size: 1.3rem;
            margin: 20px 10px;
          }

          .close-button {
            font-size: 1.1rem;
            padding: 15px 35px;
            border: 3px solid #333;
          }

          /* Floating Hearts - Reduce on mobile for performance */
          .floating-heart {
            font-size: 20px !important;
          }

          .confetti-piece {
            width: 8px;
            height: 8px;
          }
        }

        /* Medium Mobile to Small Tablet (481px - 768px) */
        @media (min-width: 481px) and (max-width: 768px) {
          .valentine-container {
            padding: 30px 20px;
          }

          /* Envelope Section */
          .kitty-ears {
            width: 150px;
          }

          .ear {
            width: 50px;
            height: 60px;
          }

          .kitty-head {
            width: 170px;
            height: 155px;
          }

          .kitty-eyes {
            gap: 40px;
            padding-top: 42px;
          }

          .kitty-nose {
            width: 18px;
            height: 14px;
          }

          .whisker {
            width: 35px;
          }

          .w1, .w2, .w3 {
            left: -30px;
          }

          .w4, .w5, .w6 {
            right: -30px;
          }

          .kitty-bow {
            left: 95px;
          }

          .bow-left, .bow-right {
            width: 25px;
            height: 25px;
          }

          .bow-center {
            width: 13px;
            height: 13px;
          }

          .envelope {
            width: 250px;
            height: 170px;
          }

          .envelope-body::before {
            font-size: 65px;
          }

          .tap-text {
            font-size: 1.6rem;
          }

          /* Question Section */
          .question-title {
            font-size: 2.5rem;
            margin-bottom: 35px;
          }

          .mini-kitty-face {
            width: 90px;
            height: 90px;
          }

          .mini-ear {
            width: 22px;
            height: 28px;
          }

          .mini-eyes {
            gap: 18px;
            padding-top: 26px;
          }

          .mini-eye {
            width: 7px;
            height: 7px;
          }

          .mini-bow {
            width: 18px;
            height: 18px;
          }

          .mini-bow-dot {
            width: 7px;
            height: 7px;
          }

          /* Buttons */
          .button-container {
            gap: 25px;
          }

          .yes-button, .no-button {
            font-size: 1.3rem;
            padding: 18px 45px;
          }

          /* Success Section */
          .celebration-title {
            font-size: 2.8rem;
          }

          .happy-kitty-face {
            width: 100px;
            height: 100px;
          }

          .happy-ear {
            width: 25px;
            height: 30px;
          }

          .happy-eyes {
            gap: 20px;
            padding-top: 28px;
          }

          .happy-eye {
            font-size: 20px;
          }

          .happy-bow {
            width: 22px;
            height: 22px;
          }

          .love-message {
            font-size: 1.5rem;
          }

          .close-button {
            font-size: 1.2rem;
            padding: 16px 40px;
          }
        }

        /* Tablets (769px - 1024px) */
        @media (min-width: 769px) and (max-width: 1024px) {
          .question-title {
            font-size: 3rem;
          }

          .celebration-title {
            font-size: 3.5rem;
          }

          .envelope {
            width: 280px;
            height: 190px;
          }

          .envelope-body::before {
            font-size: 75px;
          }
        }

        /* Touch Device Optimizations */
        @media (hover: none) and (pointer: coarse) {
          /* Better touch targets */
          .yes-button, .no-button {
            min-width: 150px;
            min-height: 60px;
          }

          .envelope-container {
            padding: 20px;
            -webkit-tap-highlight-color: transparent;
          }

          .close-button {
            min-height: 60px;
          }

          /* Remove hover effects on touch devices */
          .yes-button:hover,
          .no-button:hover,
          .close-button:hover {
            transform: none;
          }

          .yes-button:active {
            transform: scale(0.95);
          }

          .close-button:active {
            transform: scale(0.95);
          }
        }

        /* Landscape Mobile Orientation */
        @media (max-height: 600px) and (orientation: landscape) {
          .question-title {
            font-size: 2rem;
            margin-bottom: 20px;
          }

          .celebration-title {
            font-size: 2.2rem;
            margin-bottom: 15px;
          }

          .mini-kitty,
          .happy-kitty {
            margin: 15px 0;
          }

          .button-container {
            flex-direction: row;
            gap: 20px;
          }

          .love-message {
            margin: 15px 0;
          }

          .kitty-head {
            width: 140px;
            height: 130px;
          }

          .envelope {
            width: 220px;
            height: 150px;
          }
        }

        /* Large Screens (1440px+) */
        @media (min-width: 1440px) {
          .question-title {
            font-size: 4rem;
          }

          .celebration-title {
            font-size: 4.5rem;
          }

          .envelope {
            width: 350px;
            height: 230px;
          }

          .envelope-body::before {
            font-size: 100px;
          }

          .kitty-head {
            width: 230px;
            height: 210px;
          }

          .kitty-ears {
            width: 210px;
          }

          .ear {
            width: 70px;
            height: 80px;
          }

          .tap-text {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </div>
  );
}
