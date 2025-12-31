

// import React, { useState, useEffect, useRef } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import logos from "../assets/logos.png";
// import "./Navbar.css";
// import { FiMenu, FiX, FiPhoneCall, FiUser } from "react-icons/fi";

// function Navbar() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [menuOpen, setMenuOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   // const [user, setUser] = useState(null); // 🧠 Logged-in user data
//   const [user, setUser] = useState(null);
//   const [driver, setDriver] = useState(null);
//   const [mechanic, setMechanic] = useState(null);
//   const handleMenuToggle = () => setMenuOpen(!menuOpen);
//   const searchRef = useRef(null);

//   useEffect(() => {
//     function handleClickOutside(event) {
//       if (
//         searchRef.current &&
//         !searchRef.current.contains(event.target)
//       ) {
//         setSuggestions([]);
//       }
//     }

//     document.addEventListener("mousedown", handleClickOutside);
//     document.addEventListener("touchstart", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("touchstart", handleClickOutside);
//     };
//   }, []);

//   useEffect(() => {
//     const loadAuth = () => {
//       const savedUser = localStorage.getItem("currentUser");
//       const savedDriver = localStorage.getItem("driver");
//       const savedMechanic = localStorage.getItem("mechanic");

//       setUser(savedUser ? JSON.parse(savedUser) : null);
//       setDriver(savedDriver ? JSON.parse(savedDriver) : null);
//       setMechanic(savedMechanic ? JSON.parse(savedMechanic) : null);
//     };

//     loadAuth();
//     window.addEventListener("storage", loadAuth);
//     return () => window.removeEventListener("storage", loadAuth);
//   }, [location]);


//   function handleLogout() {
//     localStorage.removeItem("currentUser");
//     localStorage.removeItem("driver");
//     localStorage.removeItem("mechanic");

//     setUser(null);
//     setDriver(null);
//     setMechanic(null);

//     navigate("/");
//   }
//   // 🔍 Handle search typing
//   const isVIN = (value) =>
//     /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);



//   async function handleSearchInput(e) {
//     const value = e.target.value;
//     setSearch(value);

//     if (!value.trim()) {
//       setSuggestions([]);
//       return;
//     }

//     // 🚗 VIN detected → decode
//     if (isVIN(value)) {
//       setLoading(true);
//       try {
//         const res = await fetch(
//           `http://localhost:6003/api/decode-vin/${value}`
//         );
//         const json = await res.json();

//         const parts = Array.isArray(json.relevantParts)
//           ? json.relevantParts
//           : [];

//         setSuggestions(parts.slice(0, 8));
//       } catch (err) {
//         console.error("VIN decode failed", err);
//       } finally {
//         setLoading(false);
//       }
//       return;
//     }

//     // 🔍 Normal smart part search (ANY FIELD)
//     setLoading(true);
//     try {
//       const res = await fetch(
//         `http://localhost:6003/api/parts?search=${encodeURIComponent(value)}`
//       );
//       const data = await res.json();
//       setSuggestions(data.slice(0, 8));
//     } catch (err) {
//       console.error("Search failed", err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   function handleSelectPart(partId) {
//     setSuggestions([]);
//     setSearch("");
//     navigate(`/part/${partId}`);
//   }


//   function handleSubmit(e) {
//     e.preventDefault();
//     if (!search.trim()) return;

//     // VIN → catalog with VIN param
//     if (isVIN(search.trim())) {
//       navigate(`/catalog?vin=${search.trim()}`);
//     } else {
//       // Normal search → catalog search
//       navigate(`/catalog?search=${encodeURIComponent(search.trim())}`);
//     }

//     setSuggestions([]);
//   }



//   return (
//     <nav className="navbar">
//       {/* ================= Top Section ================= */}
//       <div className="navbar-top">
//         <div className="navbar-logo" onClick={() => navigate("/")}>
//           <img src={logos} alt="Logos" className="logo-img" />
//           <h2 className="logo-text">FairDealTruckParts</h2>
//         </div>

//         {/* Search Bar */}
//         <div className="search-container" ref={searchRef}>
//           <form onSubmit={handleSubmit}>

//             <input
//               type="text"
//               placeholder="Search by Part, Brand, OEM or VIN (17 characters)"
//               value={search}
//               onChange={handleSearchInput}
//               className="search-input"
//             />
//           </form>

//           {suggestions.length > 0 && (
//             <div className="suggestion-box">
//               {suggestions.map((p) => (
//                 <div
//                   key={p._id}
//                   onClick={() => handleSelectPart(p._id)}
//                   className="suggestion-item"
//                 >
//                   <img
//                     src={p.images?.[0] || "https://via.placeholder.com/40x40"}
//                     alt={p.partName}
//                     className="suggestion-img"
//                   />
//                   <div>
//                     <strong>{p.partName}</strong>
//                     <p>{p.brand || "Unknown Brand"}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {loading && <div className="search-loading">Searching...</div>}
//         </div>

//         {/* Call + Login or Welcome */}
//         <div className="contact-login">
//           <a href="tel:+919876543210" className="call-section">
//             <FiPhoneCall size={22} />
//             <span>+91 98765 43210</span>
//           </a>


//           {/* 🚚 DRIVER LOGGED IN */}
//           {driver ? (
//             <div className="user-section">
//               <span className="welcome-text">
//                 🚚 Driver: {driver.name?.split(" ")[0]}
//               </span>

//               <button
//                 className="profile-btn"
//                 onClick={() => navigate("/DriverDashboard")}
//               >
//                 Dashboard
//               </button>

//               <button className="logout-btn" onClick={handleLogout}>
//                 Logout
//               </button>
//             </div>

//           ) : mechanic ? (
//             <div className="user-section">
//               <span className="welcome-text">
//                 🔧 Mechanic: {mechanic.name?.split(" ")[0]}
//               </span>

//               <button
//                 className="profile-btn"
//                 onClick={() => navigate("/MechanicDashboard")}
//               >
//                 Dashboard
//               </button>

//               <button className="logout-btn" onClick={handleLogout}>
//                 Logout
//               </button>
//             </div>

//           ) : user ? (
//             <div className="user-section">
//               <span className="welcome-text">
//                 Welcome, {user.name?.split(" ")[0]} 👋
//               </span>

//               <button
//                 className="profile-btn"
//                 onClick={() => navigate("/profile")}
//               >
//                 <FiUser size={18} /> Profile
//               </button>

//               <button className="logout-btn" onClick={handleLogout}>
//                 Logout
//               </button>
//             </div>

//           )


//             : (
//               <div className="auth-buttons">
//                 <button
//                   className="login-btn"
//                   onClick={() => navigate("/SignupStep1")}
//                 >
//                   User Login
//                 </button>

//                 <button
//                   className="login-btn"
//                   onClick={() => navigate("/DriverSignup")}
//                 >
//                   Driver
//                 </button>

//                 <button
//                   className="login-btn"
//                   onClick={() => navigate("/MechanicSignup")}
//                 >
//                   Mechanic
//                 </button>
//               </div>
//             )}

//         </div>
//       </div>

//       {/* ================= Bottom Nav Links ================= */}
//       <div className={`navbar-bottom ${menuOpen ? "active" : ""}`}>
//         <Link
//           to="/"
//           className={location.pathname === "/" ? "active-link" : ""}
//           onClick={() => setMenuOpen(false)}
//         >
//           Home
//         </Link>
//         <Link
//           to="/catalog"
//           className={location.pathname === "/catalog" ? "active-link" : ""}
//           onClick={() => setMenuOpen(false)}
//         >
//           Parts for trucks
//         </Link>
//         <Link
//           to="/tractor-category"
//           className={
//             location.pathname === "/tractor-category" ? "active-link" : ""
//           }
//           onClick={() => setMenuOpen(false)}
//         >
//           Parts for tractors
//         </Link>
//         <Link
//           to="/PickupCategory"
//           className={
//             location.pathname === "/PickupCategory" ? "active-link" : ""
//           }
//           onClick={() => setMenuOpen(false)}
//         >
//           Parts for Pickup Trucks
//         </Link>
//         <Link
//           to="/checkout"
//           className={location.pathname === "/checkout" ? "active-link" : ""}
//           onClick={() => setMenuOpen(false)}
//         >
//           Checkout
//         </Link>
//         <Link
//           to="/my-orders"
//           className={location.pathname === "/my-orders" ? "active-link" : ""}
//           onClick={() => setMenuOpen(false)}
//         >
//           My Orders
//         </Link>
//         <Link
//           to="/CustomerProblem"
//           className={location.pathname === "/CustomerProblem" ? "active-link" : ""}
//           onClick={() => setMenuOpen(false)}
//         >
//           Raise a Problem
//         </Link>

//         <Link
//           to="/admin"
//           className={location.pathname === "/admin" ? "active-link" : ""}
//           onClick={() => setMenuOpen(false)}
//         >
//           Admin
//         </Link>
//       </div>
//     </nav>
//   );
// }

// // // // // // export default Navbar;

// // // // // import React, { useState, useEffect, useRef } from "react";
// // // // // import { Link, useLocation, useNavigate } from "react-router-dom";
// // // // // import logos from "../assets/logos.png";
// // // // // import { FiPhoneCall, FiUser, FiMenu, FiX } from "react-icons/fi";

// // // // // export default function Navbar() {
// // // // //   const location = useLocation();
// // // // //   const navigate = useNavigate();
// // // // //   const searchRef = useRef(null);

// // // // //   /* ================= STATE ================= */
// // // // //   const [menuOpen, setMenuOpen] = useState(false);
// // // // //   const [search, setSearch] = useState("");
// // // // //   const [suggestions, setSuggestions] = useState([]);
// // // // //   const [loading, setLoading] = useState(false);

// // // // //   const [user, setUser] = useState(null);
// // // // //   const [driver, setDriver] = useState(null);
// // // // //   const [mechanic, setMechanic] = useState(null);
// // // // //   const [isAdmin, setIsAdmin] = useState(false);

// // // // //   const CACHE_KEY = "navbar_search_cache_";

// // // // //   /* ================= ADMIN CHECK ================= */
// // // // //   useEffect(() => {
// // // // //     setIsAdmin(localStorage.getItem("isAdmin") === "true");
// // // // //   }, []);

// // // // //   /* ================= AUTH LOAD ================= */
// // // // //   useEffect(() => {
// // // // //     const loadAuth = () => {
// // // // //       setUser(JSON.parse(localStorage.getItem("currentUser")));
// // // // //       setDriver(JSON.parse(localStorage.getItem("driver")));
// // // // //       setMechanic(JSON.parse(localStorage.getItem("mechanic")));
// // // // //     };

// // // // //     loadAuth();
// // // // //     window.addEventListener("storage", loadAuth);
// // // // //     return () => window.removeEventListener("storage", loadAuth);
// // // // //   }, [location]);

// // // // //   /* ================= CLICK OUTSIDE ================= */
// // // // //   useEffect(() => {
// // // // //     const handler = (e) => {
// // // // //       if (searchRef.current && !searchRef.current.contains(e.target)) {
// // // // //         setSuggestions([]);
// // // // //       }
// // // // //     };
// // // // //     document.addEventListener("mousedown", handler);
// // // // //     document.addEventListener("touchstart", handler);
// // // // //     return () => {
// // // // //       document.removeEventListener("mousedown", handler);
// // // // //       document.removeEventListener("touchstart", handler);
// // // // //     };
// // // // //   }, []);
// // // // //   useEffect(() => {
// // // // //   const handleClickOutside = (e) => {
// // // // //     if (searchRef.current && !searchRef.current.contains(e.target)) {
// // // // //       setSuggestions([]);   // close dropdown
// // // // //       setLoading(false);    // stop loader if running
// // // // //     }
// // // // //   };

// // // // //   document.addEventListener("mousedown", handleClickOutside);
// // // // //   document.addEventListener("touchstart", handleClickOutside);

// // // // //   return () => {
// // // // //     document.removeEventListener("mousedown", handleClickOutside);
// // // // //     document.removeEventListener("touchstart", handleClickOutside);
// // // // //   };
// // // // // }, []);

// // // // //   /* ================= HELPERS ================= */
// // // // //   const isVIN = (value) =>
// // // // //     /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);

// // // // //   function handleLogout() {
// // // // //     localStorage.removeItem("currentUser");
// // // // //     localStorage.removeItem("driver");
// // // // //     localStorage.removeItem("mechanic");
// // // // //     localStorage.removeItem("isAdmin");
// // // // //     setUser(null);
// // // // //     setDriver(null);
// // // // //     setMechanic(null);
// // // // //     setIsAdmin(false);
// // // // //     navigate("/");
// // // // //   }

// // // // //   /* ================= SEARCH ================= */
// // // // //   async function handleSearchInput(e) {
// // // // //     const value = e.target.value;
// // // // //     setSearch(value);

// // // // //     if (!value.trim()) {
// // // // //       setSuggestions([]);
// // // // //       return;
// // // // //     }

// // // // //     // CACHE
// // // // //     const cached = localStorage.getItem(CACHE_KEY + value);
// // // // //     if (cached) {
// // // // //       setSuggestions(JSON.parse(cached));
// // // // //       return;
// // // // //     }

// // // // //     setLoading(true);
// // // // //     try {
// // // // //       let url;

// // // // //       if (isVIN(value)) {
// // // // //         url = `http://localhost:6003/api/decode-vin/${value}`;
// // // // //         const res = await fetch(url);
// // // // //         const json = await res.json();
// // // // //         const parts = json.relevantParts || [];
// // // // //         setSuggestions(parts.slice(0, 8));
// // // // //         localStorage.setItem(CACHE_KEY + value, JSON.stringify(parts.slice(0, 8)));
// // // // //       } else {
// // // // //         url = `http://localhost:6003/api/parts?search=${encodeURIComponent(value)}`;
// // // // //         const res = await fetch(url);
// // // // //         const data = await res.json();
// // // // //         setSuggestions(data.slice(0, 8));
// // // // //         localStorage.setItem(CACHE_KEY + value, JSON.stringify(data.slice(0, 8)));
// // // // //       }
// // // // //     } catch (err) {
// // // // //       console.error("Search failed", err);
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   }

// // // // //   function handleSubmit(e) {
// // // // //     e.preventDefault();
// // // // //     if (!search.trim()) return;

// // // // //     if (isVIN(search.trim())) {
// // // // //       navigate(`/catalog?vin=${search.trim()}`);
// // // // //     } else {
// // // // //       navigate(`/catalog?search=${encodeURIComponent(search.trim())}`);
// // // // //     }

// // // // //     setSuggestions([]);
// // // // //   }

// // // // //   /* ================= UI ================= */
// // // // //   return (
// // // // //     <nav className="bg-white border-b border-gray-200 shadow-md sticky top-0 z-50">
// // // // //       {/* ================= TOP ================= */}
// // // // //       <div className="flex items-center justify-between px-4 py-3">

// // // // //         {/* LOGO */}
// // // // //         <div
// // // // //           onClick={() => navigate("/")}
// // // // //           className="flex items-center gap-2 cursor-pointer"
// // // // //         >
// // // // //           <img src={logos} alt="logo" className="h-10" />
// // // // //           <h2 className="text-xl font-bold text-black">
// // // // //             FairDeal<span className="text-red-600">TruckParts</span>
// // // // //           </h2>
// // // // //         </div>

// // // // //         {/* SEARCH */}
// // // // //         <div ref={searchRef} className="relative hidden md:block w-1/2">
// // // // //           <form onSubmit={handleSubmit}>
// // // // //             <input
// // // // //               value={search}
// // // // //               onChange={handleSearchInput}
// // // // //               placeholder="Search Part, Brand, OEM or VIN (17 chars)"
// // // // //               className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-red-600"
// // // // //             />
// // // // //           </form>

// // // // //           {loading && (
// // // // //             <div className="absolute w-full bg-white p-2 text-sm text-gray-500">
// // // // //               Searching...
// // // // //             </div>
// // // // //           )}

// // // // //           {suggestions.length > 0 && (
// // // // //             <div className="absolute w-full bg-white border rounded shadow-lg z-50">
// // // // //               {suggestions.map((p) => (
// // // // //                 <div
// // // // //                   key={p._id}
// // // // //                   onClick={() => navigate(`/part/${p._id}`)}
// // // // //                   className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer"
// // // // //                 >
// // // // //                   <img
// // // // //                     src={p.images?.[0] || "https://via.placeholder.com/40"}
// // // // //                     className="w-10 h-10 object-cover rounded"
// // // // //                   />
// // // // //                   <div>
// // // // //                     <p className="font-semibold text-sm">{p.partName}</p>
// // // // //                     <p className="text-xs text-gray-500">{p.brand}</p>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               ))}
// // // // //             </div>
// // // // //           )}
// // // // //         </div>

// // // // //         {/* RIGHT */}
// // // // //         <div className="flex items-center gap-4">
// // // // //           <a
// // // // //             href="tel:+919876543210"
// // // // //             className="hidden md:flex items-center gap-1 text-gray-700 hover:text-red-600"
// // // // //           >
// // // // //             <FiPhoneCall /> +91 98765 43210
// // // // //           </a>

// // // // //           <button
// // // // //             onClick={() => setMenuOpen(!menuOpen)}
// // // // //             className="md:hidden text-2xl"
// // // // //           >
// // // // //             {menuOpen ? <FiX /> : <FiMenu />}
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>

// // // // //       {/* ================= MOBILE SEARCH ================= */}
// // // // //       <div className="px-4 pb-2 md:hidden">
// // // // //         <form onSubmit={handleSubmit}>
// // // // //           <input
// // // // //             value={search}
// // // // //             onChange={handleSearchInput}
// // // // //             placeholder="Search or VIN"
// // // // //             className="w-full px-3 py-2 border border-gray-300 rounded"
// // // // //           />
// // // // //         </form>
// // // // //       </div>

// // // // //       {/* ================= NAV LINKS ================= */}
// // // // //       <div
// // // // //         className={`${
// // // // //           menuOpen ? "block" : "hidden"
// // // // //         } md:flex md:items-center md:justify-between px-4 py-3 bg-gray-50`}
// // // // //       >
// // // // //         <div className="flex flex-col md:flex-row gap-4 md:gap-6">
// // // // //           <Link to="/" className="font-medium hover:text-red-600">Home</Link>
// // // // //           <Link to="/catalog" className="font-medium hover:text-red-600">Parts for trucks</Link>
// // // // //           <Link to="/tractor-category" className="font-medium hover:text-red-600">Parts for tractors</Link>
// // // // //           <Link to="/PickupCategory" className="font-medium hover:text-red-600">Pickup Parts</Link>
// // // // //           <Link to="/checkout" className="font-medium hover:text-red-600">Checkout</Link>
// // // // //           <Link to="/my-orders" className="font-medium hover:text-red-600">My Orders</Link>
// // // // //           <Link to="/CustomerProblem" className="font-medium hover:text-red-600">Raise a Problem</Link>

// // // // //           {isAdmin && (
// // // // //             <Link to="/admin" className="font-bold text-red-600">
// // // // //               Admin
// // // // //             </Link>
// // // // //           )}
// // // // //         </div>

// // // // //         {/* AUTH */}
// // // // //         <div className="mt-4 md:mt-0">
// // // // //           {driver ? (
// // // // //             <div className="flex gap-2">
// // // // //               <span>🚚 {driver.name?.split(" ")[0]}</span>
// // // // //               <button onClick={() => navigate("/DriverDashboard")} className="text-red-600">Dashboard</button>
// // // // //               <button onClick={handleLogout}>Logout</button>
// // // // //             </div>
// // // // //           ) : mechanic ? (
// // // // //             <div className="flex gap-2">
// // // // //               <span>🔧 {mechanic.name?.split(" ")[0]}</span>
// // // // //               <button onClick={() => navigate("/MechanicDashboard")} className="text-red-600">Dashboard</button>
// // // // //               <button onClick={handleLogout}>Logout</button>
// // // // //             </div>
// // // // //           ) : user ? (
// // // // //             <div className="flex gap-2">
// // // // //               <span>👋 {user.name?.split(" ")[0]}</span>
// // // // //               <button onClick={() => navigate("/profile")}><FiUser /></button>
// // // // //               <button onClick={handleLogout}>Logout</button>
// // // // //             </div>
// // // // //           ) : (
// // // // //             <div className="flex gap-3">
// // // // //               <button onClick={() => navigate("/SignupStep1")}>User Login</button>
// // // // //               <button onClick={() => navigate("/DriverSignup")}>Driver</button>
// // // // //               <button onClick={() => navigate("/MechanicSignup")}>Mechanic</button>
// // // // //             </div>
// // // // //           )}
// // // // //         </div>
// // // // //       </div>
// // // // //     </nav>
// // // // //   );
// // // // // }



// // // // import React, { useState, useEffect, useRef } from "react";
// // // // import { Link, useLocation, useNavigate } from "react-router-dom";
// // // // import logos from "../assets/logos.png";
// // // // import { FiPhoneCall, FiUser, FiMenu, FiX } from "react-icons/fi";

// // // // export default function Navbar() {
// // // //   const location = useLocation();
// // // //   const navigate = useNavigate();
// // // //   const searchRef = useRef(null);

// // // //   /* ================= STATE ================= */
// // // //   const [menuOpen, setMenuOpen] = useState(false);
// // // //   const [search, setSearch] = useState("");
// // // //   const [suggestions, setSuggestions] = useState([]);
// // // //   const [loading, setLoading] = useState(false);

// // // //   const [user, setUser] = useState(null);
// // // //   const [driver, setDriver] = useState(null);
// // // //   const [mechanic, setMechanic] = useState(null);
// // // //   const [isAdmin, setIsAdmin] = useState(false);

// // // //   const CACHE_KEY = "navbar_search_cache_";

// // // //   /* ================= ADMIN ================= */
// // // //   useEffect(() => {
// // // //     setIsAdmin(localStorage.getItem("isAdmin") === "true");
// // // //   }, []);

// // // //   /* ================= AUTH ================= */
// // // //   useEffect(() => {
// // // //     const loadAuth = () => {
// // // //       const u = localStorage.getItem("currentUser");
// // // //       const d = localStorage.getItem("driver");
// // // //       const m = localStorage.getItem("mechanic");

// // // //       setUser(u ? JSON.parse(u) : null);
// // // //       setDriver(d ? JSON.parse(d) : null);
// // // //       setMechanic(m ? JSON.parse(m) : null);
// // // //     };

// // // //     loadAuth();
// // // //     window.addEventListener("storage", loadAuth);
// // // //     return () => window.removeEventListener("storage", loadAuth);
// // // //   }, [location]);

// // // //   /* ================= CLICK OUTSIDE ================= */
// // // //   useEffect(() => {
// // // //     const handleClickOutside = (e) => {
// // // //       if (searchRef.current && !searchRef.current.contains(e.target)) {
// // // //         setSuggestions([]);
// // // //         setLoading(false);
// // // //       }
// // // //     };

// // // //     document.addEventListener("mousedown", handleClickOutside);
// // // //     document.addEventListener("touchstart", handleClickOutside);
// // // //     return () => {
// // // //       document.removeEventListener("mousedown", handleClickOutside);
// // // //       document.removeEventListener("touchstart", handleClickOutside);
// // // //     };
// // // //   }, []);

// // // //   /* ================= HELPERS ================= */
// // // //   const isVIN = (value) =>
// // // //     /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);

// // // //   function handleLogout() {
// // // //     localStorage.clear();
// // // //     setUser(null);
// // // //     setDriver(null);
// // // //     setMechanic(null);
// // // //     setIsAdmin(false);
// // // //     navigate("/");
// // // //   }

// // // //   /* ================= SEARCH ================= */
// // // //   async function handleSearchInput(e) {
// // // //     const value = e.target.value;
// // // //     setSearch(value);

// // // //     if (!value.trim()) {
// // // //       setSuggestions([]);
// // // //       return;
// // // //     }

// // // //     const cached = localStorage.getItem(CACHE_KEY + value);
// // // //     if (cached) {
// // // //       setSuggestions(JSON.parse(cached));
// // // //       return;
// // // //     }

// // // //     setLoading(true);
// // // //     try {
// // // //       if (isVIN(value)) {
// // // //         const res = await fetch(
// // // //           `http://localhost:6003/api/decode-vin/${value}`
// // // //         );
// // // //         const json = await res.json();
// // // //         const parts = json.relevantParts || [];
// // // //         const sliced = parts.slice(0, 8);
// // // //         setSuggestions(sliced);
// // // //         localStorage.setItem(CACHE_KEY + value, JSON.stringify(sliced));
// // // //       } else {
// // // //         const res = await fetch(
// // // //           `http://localhost:6003/api/parts?search=${encodeURIComponent(value)}`
// // // //         );
// // // //         const data = await res.json();
// // // //         const sliced = data.slice(0, 8);
// // // //         setSuggestions(sliced);
// // // //         localStorage.setItem(CACHE_KEY + value, JSON.stringify(sliced));
// // // //       }
// // // //     } catch (err) {
// // // //       console.error(err);
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }

// // // //   function handleSubmit(e) {
// // // //     e.preventDefault();
// // // //     if (!search.trim()) return;

// // // //     if (isVIN(search)) {
// // // //       navigate(`/catalog?vin=${search}`);
// // // //     } else {
// // // //       navigate(`/catalog?search=${encodeURIComponent(search)}`);
// // // //     }
// // // //     setSuggestions([]);
// // // //   }

// // // //   /* ================= UI ================= */
// // // //   return (
// // // //     <nav className="bg-white border-b shadow sticky top-0 z-50">
// // // //       {/* ================= TOP ================= */}
// // // //       <div className="flex items-center justify-between px-4 py-3">

// // // //         {/* LOGO */}
// // // //         <div
// // // //           onClick={() => navigate("/")}
// // // //           className="flex items-center gap-2 cursor-pointer"
// // // //         >
// // // //           <img src={logos} className="h-10" />
// // // //           <h2 className="text-xl font-bold">
// // // //             FairDeal<span className="text-red-600">TruckParts</span>
// // // //           </h2>
// // // //         </div>

// // // //         {/* SEARCH */}
// // // //         <div ref={searchRef} className="relative hidden md:block w-1/2">
// // // //           <form onSubmit={handleSubmit}>
// // // //             <input
// // // //               value={search}
// // // //               onChange={handleSearchInput}
// // // //               placeholder="Search Part, Brand, OEM or VIN (17 chars)"
// // // //               className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-red-600"
// // // //             />
// // // //           </form>

// // // //           {loading && (
// // // //             <div className="absolute w-full bg-white p-2 text-sm">
// // // //               Searching...
// // // //             </div>
// // // //           )}

// // // //           {suggestions.length > 0 && (
// // // //             <div className="absolute w-full bg-white border shadow-lg rounded">
// // // //               {suggestions.map((p) => (
// // // //                 <div
// // // //                   key={p._id}
// // // //                   onClick={() => navigate(`/part/${p._id}`)}
// // // //                   className="flex gap-3 p-2 hover:bg-gray-100 cursor-pointer"
// // // //                 >
// // // //                   <img
// // // //                     src={p.images?.[0] || "https://via.placeholder.com/40"}
// // // //                     className="w-10 h-10 rounded"
// // // //                   />
// // // //                   <div>
// // // //                     <p className="font-semibold text-sm">{p.partName}</p>
// // // //                     <p className="text-xs text-gray-500">{p.brand}</p>
// // // //                   </div>
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           )}
// // // //         </div>

// // // //         {/* RIGHT */}
// // // //         <div className="flex items-center gap-4">
// // // //           <a
// // // //             href="tel:+919876543210"
// // // //             className="hidden md:flex items-center gap-1"
// // // //           >
// // // //             <FiPhoneCall /> +91 98765 43210
// // // //           </a>

// // // //           {(driver || mechanic || user) && (
// // // //             <span className="hidden md:block font-medium">
// // // //               {driver && `🚚 ${driver.name?.split(" ")[0]}`}
// // // //               {mechanic && `🔧 ${mechanic.name?.split(" ")[0]}`}
// // // //               {user && `👋 ${user.name?.split(" ")[0]}`}
// // // //             </span>
// // // //           )}

// // // //           <button
// // // //             onClick={() => setMenuOpen(!menuOpen)}
// // // //             className="md:hidden text-2xl"
// // // //           >
// // // //             {menuOpen ? <FiX /> : <FiMenu />}
// // // //           </button>
// // // //         </div>
// // // //       </div>

// // // //       {/* ================= MOBILE SEARCH ================= */}
// // // //       <div className="md:hidden px-4 pb-2">
// // // //         <input
// // // //           value={search}
// // // //           onChange={handleSearchInput}
// // // //           placeholder="Search or VIN"
// // // //           className="w-full px-3 py-2 border rounded"
// // // //         />
// // // //       </div>

// // // //       {/* ================= MENU ================= */}
// // // //       <div className={`${menuOpen ? "block" : "hidden"} md:flex bg-gray-50 px-4 py-3 justify-between`}>
// // // //         <div className="flex flex-col md:flex-row gap-4">
// // // //           <Link to="/">Home</Link>
// // // //           <Link to="/catalog">Parts for trucks</Link>
// // // //           <Link to="/tractor-category">Parts for tractors</Link>
// // // //           <Link to="/PickupCategory">Pickup Parts</Link>
// // // //           <Link to="/checkout">Checkout</Link>
// // // //           <Link to="/my-orders">My Orders</Link>
// // // //           <Link to="/CustomerProblem">Raise a Problem</Link>
// // // //           {isAdmin && <Link to="/admin" className="text-red-600 font-bold">Admin</Link>}
// // // //         </div>

// // // //         <div className="mt-4 md:mt-0 flex gap-3">
// // // //           {(driver || mechanic || user) ? (
// // // //             <>
// // // //               <button onClick={handleLogout}>Logout</button>
// // // //             </>
// // // //           ) : (
// // // //             <>
// // // //               <button onClick={() => navigate("/SignupStep1")}>User Login</button>
// // // //               <button onClick={() => navigate("/DriverSignup")}>Driver</button>
// // // //               <button onClick={() => navigate("/MechanicSignup")}>Mechanic</button>
// // // //             </>
// // // //           )}
// // // //         </div>
// // // //       </div>
// // // //     </nav>
// // // //   );
// // // // }

// // // import React, { useState, useEffect, useRef } from "react";
// // // import { Link, useLocation, useNavigate } from "react-router-dom";
// // // import logos from "../assets/logos.png";
// // // import { FiPhoneCall, FiUser, FiMenu, FiX } from "react-icons/fi";

// // // export default function Navbar() {
// // //   const location = useLocation();
// // //   const navigate = useNavigate();
// // //   const searchRef = useRef(null);

// // //   /* ================= STATE ================= */
// // //   const [menuOpen, setMenuOpen] = useState(false);
// // //   const [search, setSearch] = useState("");
// // //   const [suggestions, setSuggestions] = useState([]);
// // //   const [loading, setLoading] = useState(false);

// // //   const [user, setUser] = useState(null);
// // //   const [driver, setDriver] = useState(null);
// // //   const [mechanic, setMechanic] = useState(null);
// // //   const [isAdmin, setIsAdmin] = useState(false);

// // //   const CACHE_KEY = "navbar_search_cache_";

// // //   /* ================= ADMIN ================= */
// // //   useEffect(() => {
// // //     setIsAdmin(localStorage.getItem("isAdmin") === "true");
// // //   }, []);

// // //   /* ================= AUTH LOAD ================= */
// // //   useEffect(() => {
// // //     const loadAuth = () => {
// // //       setUser(JSON.parse(localStorage.getItem("currentUser")));
// // //       setDriver(JSON.parse(localStorage.getItem("driver")));
// // //       setMechanic(JSON.parse(localStorage.getItem("mechanic")));
// // //     };

// // //     loadAuth();
// // //     window.addEventListener("storage", loadAuth);
// // //     return () => window.removeEventListener("storage", loadAuth);
// // //   }, [location]);

// // //   /* ================= CLICK OUTSIDE (ONLY ONE) ================= */
// // //   useEffect(() => {
// // //     const handleClickOutside = (e) => {
// // //       if (searchRef.current && !searchRef.current.contains(e.target)) {
// // //         setSuggestions([]);
// // //         setLoading(false);
// // //       }
// // //     };

// // //     document.addEventListener("mousedown", handleClickOutside);
// // //     document.addEventListener("touchstart", handleClickOutside);

// // //     return () => {
// // //       document.removeEventListener("mousedown", handleClickOutside);
// // //       document.removeEventListener("touchstart", handleClickOutside);
// // //     };
// // //   }, []);

// // //   /* ================= HELPERS ================= */
// // //   const isVIN = (value) =>
// // //     /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);

// // //   function handleLogout() {
// // //     localStorage.clear();
// // //     setUser(null);
// // //     setDriver(null);
// // //     setMechanic(null);
// // //     setIsAdmin(false);
// // //     navigate("/");
// // //   }

// // //   /* ================= SEARCH ================= */
// // //   async function handleSearchInput(e) {
// // //     const value = e.target.value;
// // //     setSearch(value);

// // //     if (!value.trim()) {
// // //       setSuggestions([]);
// // //       return;
// // //     }

// // //     const cached = localStorage.getItem(CACHE_KEY + value);
// // //     if (cached) {
// // //       setSuggestions(JSON.parse(cached));
// // //       return;
// // //     }

// // //     setLoading(true);
// // //     try {
// // //       let results = [];

// // //       if (isVIN(value)) {
// // //         const res = await fetch(`http://localhost:6003/api/decode-vin/${value}`);
// // //         const json = await res.json();
// // //         results = json.relevantParts || [];
// // //       } else {
// // //         const res = await fetch(
// // //           `http://localhost:6003/api/parts?search=${encodeURIComponent(value)}`
// // //         );
// // //         results = await res.json();
// // //       }

// // //       const sliced = results.slice(0, 8);
// // //       setSuggestions(sliced);
// // //       localStorage.setItem(CACHE_KEY + value, JSON.stringify(sliced));
// // //     } catch (err) {
// // //       console.error("Search failed", err);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }

// // //   function handleSubmit(e) {
// // //     e.preventDefault();
// // //     if (!search.trim()) return;

// // //     navigate(
// // //       isVIN(search)
// // //         ? `/catalog?vin=${search}`
// // //         : `/catalog?search=${encodeURIComponent(search)}`
// // //     );

// // //     setSuggestions([]);
// // //   }

// // //   /* ================= UI ================= */
// // //   return (
// // //     <nav className="bg-white border-b shadow sticky top-0 z-50">
// // //       {/* TOP BAR */}
// // //       <div className="flex items-center justify-between px-4 py-3">

// // //         {/* LOGO */}
// // //         <div onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
// // //           <img src={logos} alt="logo" className="h-10" />
// // //           <h2 className="text-xl font-bold">
// // //             FairDeal<span className="text-red-600">TruckParts</span>
// // //           </h2>
// // //         </div>

// // //         {/* SEARCH (DESKTOP) */}
// // //         <div ref={searchRef} className="relative hidden md:block w-1/2">
// // //           <form onSubmit={handleSubmit}>
// // //             <input
// // //               value={search}
// // //               onChange={handleSearchInput}
// // //               placeholder="Search Part, Brand, OEM or VIN (17 chars)"
// // //               className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-red-600"
// // //             />
// // //           </form>

// // //           {loading && (
// // //             <div className="absolute w-full bg-white p-2 text-sm text-gray-500">
// // //               Searching...
// // //             </div>
// // //           )}

// // //           {suggestions.length > 0 && (
// // //             <div className="absolute w-full bg-white border rounded shadow-lg">
// // //               {suggestions.map((p) => (
// // //                 <div
// // //                   key={p._id}
// // //                   onClick={() => navigate(`/part/${p._id}`)}
// // //                   className="flex gap-3 p-2 hover:bg-gray-100 cursor-pointer"
// // //                 >
// // //                   <img
// // //                     src={p.images?.[0] || "https://via.placeholder.com/40"}
// // //                     className="w-10 h-10 rounded object-cover"
// // //                   />
// // //                   <div>
// // //                     <p className="font-semibold text-sm">{p.partName}</p>
// // //                     <p className="text-xs text-gray-500">{p.brand}</p>
// // //                   </div>
// // //                 </div>
// // //               ))}
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* RIGHT SIDE */}
// // //         <div className="flex items-center gap-4">
// // //           <a href="tel:+919876543210" className="hidden md:flex items-center gap-1 text-gray-700">
// // //             <FiPhoneCall /> +91 98765 43210
// // //           </a>

// // //           {(user || driver || mechanic) && (
// // //             <span className="hidden md:block font-medium">
// // //               {user?.name || driver?.name || mechanic?.name}
// // //             </span>
// // //           )}

// // //           <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-2xl">
// // //             {menuOpen ? <FiX /> : <FiMenu />}
// // //           </button>
// // //         </div>
// // //       </div>

// // //       {/* MOBILE SEARCH */}
// // //       <div ref={searchRef} className="px-4 pb-2 md:hidden relative">
// // //         <form onSubmit={handleSubmit}>
// // //           <input
// // //             value={search}
// // //             onChange={handleSearchInput}
// // //             placeholder="Search or VIN"
// // //             className="w-full px-3 py-2 border rounded"
// // //           />
// // //         </form>

// // //         {suggestions.length > 0 && (
// // //           <div className="absolute w-full bg-white border rounded shadow-lg">
// // //             {suggestions.map((p) => (
// // //               <div
// // //                 key={p._id}
// // //                 onClick={() => navigate(`/part/${p._id}`)}
// // //                 className="p-2 border-b cursor-pointer"
// // //               >
// // //                 {p.partName}
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* LINKS + AUTH */}
// // //       {menuOpen && (
// // //         <div className="px-4 py-3 bg-gray-50 space-y-3">
// // //           <Link to="/">Home</Link>
// // //           <Link to="/catalog">Parts for trucks</Link>
// // //           <Link to="/tractor-category">Parts for tractors</Link>
// // //           <Link to="/PickupCategory">Pickup Parts</Link>
// // //           <Link to="/checkout">Checkout</Link>
// // //           <Link to="/my-orders">My Orders</Link>
// // //           <Link to="/CustomerProblem">Raise a Problem</Link>
// // //           {isAdmin && <Link to="/admin" className="text-red-600 font-bold">Admin</Link>}
// // //           <button onClick={handleLogout} className="text-red-600">Logout</button>
// // //         </div>
// // //       )}
// // //     </nav>
// // //   );
// // // }


// // import React, { useState, useEffect, useRef } from "react";
// // import { Link, useLocation, useNavigate } from "react-router-dom";
// // import logos from "../assets/logos.png";
// // import { FiPhoneCall, FiUser, FiMenu, FiX } from "react-icons/fi";

// // export default function Navbar() {
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const searchRef = useRef(null);

// //   /* ================= STATE ================= */
// //   const [menuOpen, setMenuOpen] = useState(false);
// //   const [search, setSearch] = useState("");
// //   const [suggestions, setSuggestions] = useState([]);
// //   const [loading, setLoading] = useState(false);

// //   const [user, setUser] = useState(null);
// //   const [driver, setDriver] = useState(null);
// //   const [mechanic, setMechanic] = useState(null);
// //   const [isAdmin, setIsAdmin] = useState(false);

// //   const CACHE_KEY = "navbar_search_cache_";

// //   /* ================= ADMIN ================= */
// //   useEffect(() => {
// //     setIsAdmin(localStorage.getItem("isAdmin") === "true");
// //   }, []);

// //   /* ================= AUTH LOAD ================= */
// //   useEffect(() => {
// //     const loadAuth = () => {
// //       setUser(JSON.parse(localStorage.getItem("currentUser")));
// //       setDriver(JSON.parse(localStorage.getItem("driver")));
// //       setMechanic(JSON.parse(localStorage.getItem("mechanic")));
// //     };

// //     loadAuth();
// //     window.addEventListener("storage", loadAuth);
// //     return () => window.removeEventListener("storage", loadAuth);
// //   }, [location]);

// //   /* ================= CLICK OUTSIDE ================= */
// //   useEffect(() => {
// //     const handleClickOutside = (e) => {
// //       if (searchRef.current && !searchRef.current.contains(e.target)) {
// //         setSuggestions([]);
// //         setLoading(false);
// //       }
// //     };

// //     document.addEventListener("mousedown", handleClickOutside);
// //     document.addEventListener("touchstart", handleClickOutside);

// //     return () => {
// //       document.removeEventListener("mousedown", handleClickOutside);
// //       document.removeEventListener("touchstart", handleClickOutside);
// //     };
// //   }, []);

// //   /* ================= HELPERS ================= */
// //   const isVIN = (value) =>
// //     /^[A-HJ-NPR-Z0-9]{17}$/i.test(value);

// //   function handleLogout() {
// //     localStorage.clear();
// //     setUser(null);
// //     setDriver(null);
// //     setMechanic(null);
// //     setIsAdmin(false);
// //     navigate("/");
// //   }

// //   /* ================= SEARCH ================= */
// //   async function handleSearchInput(e) {
// //     const value = e.target.value;
// //     setSearch(value);

// //     if (!value.trim()) {
// //       setSuggestions([]);
// //       return;
// //     }

// //     const cached = localStorage.getItem(CACHE_KEY + value);
// //     if (cached) {
// //       setSuggestions(JSON.parse(cached));
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       let results = [];

// //       if (isVIN(value)) {
// //         const res = await fetch(`http://localhost:6003/api/decode-vin/${value}`);
// //         const json = await res.json();
// //         results = json.relevantParts || [];
// //       } else {
// //         const res = await fetch(
// //           `http://localhost:6003/api/parts?search=${encodeURIComponent(value)}`
// //         );
// //         results = await res.json();
// //       }

// //       const sliced = results.slice(0, 8);
// //       setSuggestions(sliced);
// //       localStorage.setItem(CACHE_KEY + value, JSON.stringify(sliced));
// //     } catch (err) {
// //       console.error("Search failed", err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   function handleSubmit(e) {
// //     e.preventDefault();
// //     if (!search.trim()) return;

// //     navigate(
// //       isVIN(search)
// //         ? `/catalog?vin=${search}`
// //         : `/catalog?search=${encodeURIComponent(search)}`
// //     );

// //     setSuggestions([]);
// //   }

// //   /* ================= UI ================= */
// //   return (
// //     <nav className="bg-white border-b shadow sticky top-0 z-50">
// //       {/* TOP BAR */}
// //       <div className="flex items-center justify-between px-4 py-3">

// //         {/* LOGO */}
// //         <div onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
// //           <img src={logos} alt="logo" className="h-10" />
// //           <h2 className="text-xl font-bold">
// //             FairDeal<span className="text-red-600">TruckParts</span>
// //           </h2>
// //         </div>

// //         {/* SEARCH (DESKTOP) */}
// //         <div ref={searchRef} className="relative hidden md:block w-1/2">
// //           <form onSubmit={handleSubmit}>
// //             <input
// //               value={search}
// //               onChange={handleSearchInput}
// //               placeholder="Search Part, Brand, OEM or VIN (17 chars)"
// //               className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-red-600"
// //             />
// //           </form>

// //           {loading && (
// //             <div className="absolute w-full bg-white p-2 text-sm text-gray-500">
// //               Searching...
// //             </div>
// //           )}

// //           {suggestions.length > 0 && (
// //             <div className="absolute w-full bg-white border rounded shadow-lg z-50">
// //               {suggestions.map((p) => (
// //                 <div
// //                   key={p._id}
// //                   onClick={() => navigate(`/part/${p._id}`)}
// //                   className="flex gap-3 p-2 hover:bg-gray-100 cursor-pointer"
// //                 >
// //                   <img
// //                     src={p.images?.[0] || "https://via.placeholder.com/40"}
// //                     className="w-10 h-10 rounded object-cover"
// //                   />
// //                   <div>
// //                     <p className="font-semibold text-sm">{p.partName}</p>
// //                     <p className="text-xs text-gray-500">{p.brand}</p>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>

// //         {/* RIGHT SIDE */}
// //         <div className="flex items-center gap-4">
// //           <a href="tel:+919876543210" className="hidden md:flex items-center gap-1 text-gray-700">
// //             <FiPhoneCall /> +91 98765 43210
// //           </a>

// //           {(user || driver || mechanic) && (
// //             <span className="hidden md:block font-medium">
// //               {user?.name || driver?.name || mechanic?.name}
// //             </span>
// //           )}

// //           <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-2xl">
// //             {menuOpen ? <FiX /> : <FiMenu />}
// //           </button>
// //         </div>
// //       </div>

// //       {/* MOBILE SEARCH */}
// //       <div ref={searchRef} className="px-4 pb-2 md:hidden relative">
// //         <form onSubmit={handleSubmit}>
// //           <input
// //             value={search}
// //             onChange={handleSearchInput}
// //             placeholder="Search or VIN"
// //             className="w-full px-3 py-2 border rounded"
// //           />
// //         </form>

// //         {suggestions.length > 0 && (
// //           <div className="absolute w-full bg-white border rounded shadow-lg">
// //             {suggestions.map((p) => (
// //               <div
// //                 key={p._id}
// //                 onClick={() => navigate(`/part/${p._id}`)}
// //                 className="p-2 border-b cursor-pointer"
// //               >
// //                 {p.partName}
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       {/* ================= HORIZONTAL SCROLL LINKS BELOW SEARCH ================= */}
// //       <div className="overflow-x-auto whitespace-nowrap px-4 py-2 bg-gray-50 flex items-center gap-4">
// //         <Link to="/" className="inline-block font-medium hover:text-red-600">Home</Link>
// //         <Link to="/catalog" className="inline-block font-medium hover:text-red-600">Parts for trucks</Link>
// //         <Link to="/tractor-category" className="inline-block font-medium hover:text-red-600">Parts for tractors</Link>
// //         <Link to="/PickupCategory" className="inline-block font-medium hover:text-red-600">Pickup Parts</Link>
// //         <Link to="/checkout" className="inline-block font-medium hover:text-red-600">Checkout</Link>
// //         <Link to="/my-orders" className="inline-block font-medium hover:text-red-600">My Orders</Link>
// //         <Link to="/CustomerProblem" className="inline-block font-medium hover:text-red-600">Raise a Problem</Link>
// //         {isAdmin && <Link to="/admin" className="inline-block font-bold text-red-600">Admin</Link>}
// //       </div>
// //     </nav>
// //   );
// // }


import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logos from "../assets/logos.png";
import { FiPhoneCall, FiUser, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const signupRef = useRef(null);

  /* ================= STATE ================= */
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSignupCard, setShowSignupCard] = useState(false);

  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState(null);
  const [driver, setDriver] = useState(null);
  const [mechanic, setMechanic] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef(null);
  const CACHE_KEY = "navbar_search_cache_";

  /* ================= ADMIN ================= */
  // useEffect(() => {
  //   setIsAdmin(localStorage.getItem("isAdmin") === "true");
  // }, []);

  useEffect(() => {
    const syncAdmin = () => {
      setIsAdmin(localStorage.getItem("isAdmin") === "true");
    };

    syncAdmin(); // initial load
    window.addEventListener("storage", syncAdmin);

    return () => window.removeEventListener("storage", syncAdmin);
  }, []);

  /* ================= AUTH LOAD ================= */
  useEffect(() => {
    const loadAuth = () => {
      setUser(JSON.parse(localStorage.getItem("currentUser")));
      setDriver(JSON.parse(localStorage.getItem("driver")));
      setMechanic(JSON.parse(localStorage.getItem("mechanic")));
    };
    loadAuth();
    window.addEventListener("storage", loadAuth);
    return () => window.removeEventListener("storage", loadAuth);
  }, [location]);

  /* ================= CLICK OUTSIDE ================= */
  useEffect(() => {
    const handler = (e) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setSuggestions([]);
        setLoading(false);
      }

      if (
        signupRef.current &&
        !signupRef.current.contains(e.target)
      ) {
        setShowSignupCard(false);
      }
    };

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, []);


  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, []);

  function goToDashboard() {
    if (driver) navigate("/DriverDashboard");
    else if (mechanic) navigate("/MechanicDashboard");
    else navigate("/profile");
  }



  /* ================= HELPERS ================= */
  const isVIN = (v) => /^[A-HJ-NPR-Z0-9]{17}$/i.test(v);

  function handleLogout() {
    localStorage.clear();
    setUser(null);
    setDriver(null);
    setMechanic(null);
    setIsAdmin(false);
    navigate("/");
  }

  /* ================= SEARCH ================= */
  async function handleSearchInput(e) {
    const value = e.target.value;
    setSearch(value);

    if (!value.trim()) {
      setSuggestions([]);
      return;
    }

    const cached = localStorage.getItem(CACHE_KEY + value);
    if (cached) {
      setSuggestions(JSON.parse(cached));
      return;
    }
// https://newb-1.onrender.com
    setLoading(true);
    try {
      let results = [];
      if (isVIN(value)) {
        const res = await fetch(`https://newb-1.onrender.com/api/decode-vin/${value}`);
        const json = await res.json();
        results = json.relevantParts || [];
      } else {
        const res = await fetch(
          `https://newb-1.onrender.com/api/parts?search=${encodeURIComponent(value)}`
        );
        results = await res.json();
      }

      const sliced = results.slice(0, 8);
      setSuggestions(sliced);
      localStorage.setItem(CACHE_KEY + value, JSON.stringify(sliced));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!search.trim()) return;

    navigate(
      isVIN(search)
        ? `/catalog?vin=${search}`
        : `/catalog?search=${encodeURIComponent(search)}`
    );
    setSuggestions([]);
  }

  const displayName =
    user?.name || driver?.name || mechanic?.name;




  function handleLogout() {
    localStorage.clear();

    setUser(null);
    setDriver(null);
    setMechanic(null);
    setIsAdmin(false);

    window.dispatchEvent(new Event("storage")); // 🔥 ADD THIS
    navigate("/");
  }

  /* ================= UI ================= */
  return (
    <nav className="bg-white border-b shadow sticky top-0 z-50">
      {/* ================= TOP ================= */}
      <div className="flex items-center justify-between px-4 py-3">

        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <img src={logos} alt="logo" className="h-10" />
          <h2 className="text-xl font-bold">
            FairDeal<span className="text-red-600">TruckParts</span>
          </h2>
        </div>

        {/* SEARCH DESKTOP */}
        <div ref={searchRef} className="relative  w-1/2">
          <form onSubmit={handleSubmit}>
            <input
              value={search}
              onChange={handleSearchInput}
              placeholder="Search Part, Brand, OEM or VIN"
              className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-red-600"
            />
          </form>

          {suggestions.length > 0 && (
            <div className="absolute w-full bg-white border rounded shadow-lg z-50">
              {suggestions.map((p) => (
                <div
                  key={p._id}
                  onClick={() => navigate(`/part/${p._id}`)}
                  className="flex gap-3 p-2 hover:bg-gray-100 cursor-pointer"
                >
                  <img
                    src={p.images?.[0] || "https://via.placeholder.com/40"}
                    className="w-10 h-10 rounded object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{p.partName}</p>
                    <p className="text-xs text-gray-500">{p.brand}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4 relative" ref={signupRef}>
          <a
            href="tel:+919876543210"
            className="hidden md:flex items-center gap-1 text-gray-700"
          >
            <FiPhoneCall /> +91 98765 43210
          </a>

          {/* DESKTOP AUTH (UNCHANGED) */}

          <div className="hidden md:flex items-center relative" ref={profileRef}>
            {displayName ? (
              <>
                {/* NAME BUTTON */}
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-1 font-medium text-gray-800 hover:text-red-600"
                >
                  <FiUser />
                  {displayName.split(" ")[0]}
                </button>

                {/* DROPDOWN */}
                {showProfileMenu && (
                  <div className="absolute right-0 top-8 w-44 bg-white border rounded shadow-lg z-50">
                    <button
                      onClick={goToDashboard}
                      className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                    >
                      Dashboard
                    </button>

                    <button
                      onClick={handleLogout}
                      className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                {/* <button onClick={() => navigate("/SignupStep1")}>User</button>
                <button onClick={() => navigate("/DriverSignup")}>Driver</button>
                <button onClick={() => navigate("/MechanicSignup")}>Mechanic</button> */}
                <div className="flex gap-4">
                  <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700" onClick={() => navigate("/SignupStep1")}>
                    User
                  </button>
                  <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900" onClick={() => navigate("/DriverSignup")}>
                    Driver
                  </button>
                  <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800" onClick={() => navigate("/MechanicSignup")}>
                    Mechanic
                  </button>
                </div>
              </>
            )}
          </div>

          {/* MOBILE SIGNUP BUTTON */}
          <div className="md:hidden">
            {displayName ? (
              <span className="font-medium">{displayName.split(" ")[0]}</span>
            ) : (
              <button
                onClick={() => setShowSignupCard(!showSignupCard)}
                className="border px-3 py-1 rounded"
              >
                Sign Up
              </button>
            )}

            {/* SIGNUP CARD */}
            {showSignupCard && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow-lg w-44 z-50">
                <button
                  onClick={() => navigate("/SignupStep1")}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                >
                  User Login
                </button>
                <button
                  onClick={() => navigate("/DriverSignup")}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                >
                  Driver Signup
                </button>
                <button
                  onClick={() => navigate("/MechanicSignup")}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                >
                  Mechanic Signup
                </button>
              </div>
            )}
          </div>


        </div>
      </div>

      {/* ================= HORIZONTAL ROUTES ================= */}
      <div className="overflow-x-auto whitespace-nowrap px-4 py-2 bg-gray-50 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/catalog">Parts for trucks</Link>
        <Link to="/tractor-category">Tractor Parts</Link>
        <Link to="/PickupCategory">Pickup Parts</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/my-orders">My Orders</Link>
        <Link to="/CustomerProblem">Raise a Problem</Link>
        {isAdmin && <Link to="/admin" className="text-red-600 font-bold">Admin</Link>}
      </div>
    </nav>
  );
}


