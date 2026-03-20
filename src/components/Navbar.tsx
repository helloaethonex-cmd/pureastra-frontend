import Image from "next/image";

export default function Navbar() {
  const menuItems = [
    "Home",
    "Face",
    "Body",
    "Hair",
    "Miniz",
    "Combo",
    "Offer",
    "About",
    "Blog",
  ];

  return (
    <>
      {/* TOP BAR */}
      <div className="border-bottom py-2 px-3 bg-white">
        <div className="container d-flex align-items-center justify-content-between">

          {/* LEFT - Search */}
          <div className="d-flex align-items-center gap-2">
            <input
              type="text"
              placeholder="Search..."
              className="form-control border-0 border-bottom search-input"
            
            />
            <i className="fa-solid fa-magnifying-glass search-icon"></i>
          </div>

          {/* CENTER - Logo */}
          <div className="text-center logo-wrapper">
            <Image
              src="/img/pureastra.png"
              alt="Pureastra Logo"
              className="logo-img"
              width={180}
              height={60}
              priority
            />
          </div>

          {/* RIGHT - Icons */}
          <div className="d-flex gap-3 fs-5 nav-icons">
            <i className="fa-regular fa-heart"></i>
            <i className="fa-regular fa-user"></i>
            <i className="fa-solid fa-cart-shopping"></i>
          </div>
        </div>
      </div>

      {/* MENU BAR */}
      <div className="border-bottom py-2 menu-bar">
        <div className="container d-flex justify-content-center flex-wrap gap-4 menu-container">

          {menuItems.map((item, index) => (
            <span
              key={index}
              className="nav-item-hover menu-item">
              {item}
            </span>
          ))}

        </div>
      </div>
    </>
  );
}