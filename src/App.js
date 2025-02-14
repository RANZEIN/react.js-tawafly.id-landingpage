import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebook } from 'react-icons/fa';
import './App.css';
import phoneImage from './image/Group 10.png';
import topRightImage from './image/Layer_1.png';
import bottomLeftImage from './image/Layer_1-2.png';

function App() {
  return (
    <div className="landing-page">
      <div className="background-images">
        <motion.img
          src={topRightImage}
          className="top-right-image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{ duration: 1 }}
          alt=""
        />
        <motion.img
          src={bottomLeftImage}
          className="bottom-left-image"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 0.6, x: 0 }}
          transition={{ duration: 1 }}
          alt=""
        />
      </div>
      <motion.div
        className="content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>
          Tawafly, Partner Umroh Kamu<br />
          Sebentar Lagi Hadir
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Panduan ibadah umroh, manasik virtual, dan fitur-fitur yang bikin umrah lebih mudah.
          Kamu fokus ibadah, sisanya biar Tawafly yang urus. Daftar sekarang dan jadi yang pertama coba!
        </motion.p>
        <div className="form-section">
          <input type="email" placeholder="Masukan email kamu disini, ya!" />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ditunggu Infonya!
          </motion.button>
        </div>
        <motion.div
          className="collaboration"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p>Punya agen travel? Yuk, <a href="#kolaborasi">kolaborasi</a></p>
        </motion.div>
        <motion.div
          className="device-showcase"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <img src={phoneImage} alt="App Preview" className="phone" />
        </motion.div>
        <footer>
          <div className="footer-left">
            <p>Dibuat dengan ❤️ untuk jemaah umrah Indonesia.</p>
          </div>
          <div className="footer-right">
            <div className="social-links">
              <p>#TenangSepanjangPerjalanan</p>
              <a href="#instagram" aria-label="Instagram">
                <FaInstagram size={24} />
              </a>
              <a href="#facebook" aria-label="Facebook">
                <FaFacebook size={24} />
              </a>
            </div>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}

export default App;
