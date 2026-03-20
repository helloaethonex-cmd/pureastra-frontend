// "use client";

// export default function ShopConcern() {
//   return (
//     <>
//       <section className="shop-concern-top">
//         <h2 className="concern-title">Shop By Concern</h2>

//         <div className="concern-banner">
//           <img src="/img/leaves-bg.jpg" alt="leaves" />
//         </div>
//       </section>

     
//     </>
//   );
// }
"use client";

export default function ShopConcern() {
  const concerns = [
    { name: "Body Care", icon: "/img/body-care.png" },
    { name: "Lip Care", icon: "/img/lip-care.png" },
    { name: "Hair Care", icon: "/img/hair-care.png" },
    { name: "Skin Care", icon: "/img/skin-care.png" },
  ];

  return (
    <section className="shop-concern-top">
      
      <h2 className="concern-title">Shop By Concern</h2>

      <div className="concern-banner">
        <img src="/img/leaves-bg.jpg" alt="leaves" />

        {/* OVERLAY ITEMS */}
        <div className="concern-items">
          {concerns.map((item, index) => (
            <div className="concern-item" key={index}>
              <img src={item.icon} alt={item.name} />
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}