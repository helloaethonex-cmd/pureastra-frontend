"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        {/* TOP GRID */}
        <div className="footer-grid">

          {/* BRAND + NEWSLETTER */}
          <div className="footer-brand">
            <h2 className="logo">Pureastra</h2>

            <p className="offer-text">
              Sign up to get 10% off on your first order
            </p>

            <div className="email-box">
              <input type="email" placeholder="E-mail" />
              <button>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            {/* Social Icons */}
            <div className="social-icons">
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-x-twitter"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-pinterest"></i>
              <i className="fa-brands fa-youtube"></i>
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h4>Top Categories</h4>
            <ul>
              <li>Face Care</li>
              <li>Hair Care</li>
              <li>Body Care</li>
              <li>Combos</li>
              <li>Mini Products</li>
            </ul>
          </div>

          <div>
            <h4>Policies</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Shipping & Cancellation</li>
              <li>Returns & Refund</li>
            </ul>
          </div>

          <div>
            <h4>Best Sellers</h4>
            <ul>
              <li>Vitamin C Face Wash</li>
              <li>Brightening Serum</li>
              <li>Hair Growth Oil</li>
              <li>Face Mask</li>
            </ul>
          </div>

          <div>
            <h4>Info</h4>
            <ul>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Track Order</li>
              <li>Blogs</li>
              <li>Careers</li>
            </ul>
          </div>

        </div>

        {/* CONTACT SECTION */}
        <div className="footer-contact">
          <p><i className="fa-solid fa-envelope"></i> support@pureastra.com</p>
          <p><i className="fa-solid fa-phone"></i> +91 98765 43210</p>
        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          © 2026 Pureastra. All rights reserved.
        </div>

      </div>
    </footer>
  );
}