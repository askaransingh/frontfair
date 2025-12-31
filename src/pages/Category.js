
// // // // // // // // // src/pages/CategoryPage.js
// // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // import AdminNavbar from "./AdminNavbar";
// // // // // // // // import { useLocation } from "react-router-dom";

// // // // // // // // export default function CategoryPage() {
// // // // // // // //   const [categories, setCategories] = useState([]);
// // // // // // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // // // // // //   const [parts, setParts] = useState([]);
// // // // // // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // //   const [vin, setVin] = useState("");
// // // // // // // //   const [vinData, setVinData] = useState(null);
// // // // // // // //   const [loadingParts, setLoadingParts] = useState(false);

// // // // // // // //   const location = useLocation();
// // // // // // // //   const [cart, setCart] = useState(() => {
// // // // // // // //     // 1️⃣ First priority: cart passed from navigation
// // // // // // // //     if (location.state?.cart?.length > 0) {
// // // // // // // //       return location.state.cart;
// // // // // // // //     }

// // // // // // // //     // 2️⃣ Fallback: localStorage
// // // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // // //     const userCartKey = user ? `cart_${user.email}` : "cart_guest";
// // // // // // // //     return JSON.parse(localStorage.getItem(userCartKey)) || [];
// // // // // // // //   });

// // // // // // // //   useEffect(() => {
// // // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"))
// // // // // // // //     const userCartKey = user ? `cart_${user.email}` : "cart_guest";
// // // // // // // //     localStorage.setItem(userCartKey, JSON.stringify(cart));
// // // // // // // //   }, [cart]);

// // // // // // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // // // // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // // // // //   const itemsPerPage = 50;
// // // // // // // //   const navigate = useNavigate();

// // // // // // // //   // Fetch categories on load
// // // // // // // //   useEffect(() => {
// // // // // // // //     fetchCategories();
// // // // // // // //   }, []);

// // // // // // // //   // Fetch parts when category changes
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (selectedCat) fetchPartsForCategory(selectedCat);
// // // // // // // //   }, [selectedCat]);

// // // // // // // //   // Store cart in localStorage
// // // // // // // //   useEffect(() => {
// // // // // // // //     localStorage.setItem("cart", JSON.stringify(cart));
// // // // // // // //   }, [cart]);

// // // // // // // //   async function fetchCategories() {
// // // // // // // //     try {
// // // // // // // //       const res = await fetch("http://localhost:6003/api/categories");
// // // // // // // //       const data = await res.json();
// // // // // // // //       setCategories(data);
// // // // // // // //       if (data.length) setSelectedCat(data[0]);
// // // // // // // //     } catch (err) {
// // // // // // // //       console.error("Failed loading categories", err);
// // // // // // // //     }
// // // // // // // //   }

// // // // // // // //   // async function fetchPartsForCategory(category, searchText = "") {
// // // // // // // //   //   setLoadingParts(true);
// // // // // // // //   //   try {
// // // // // // // //   //     const q = new URLSearchParams();
// // // // // // // //   //     q.set("category", category._id);
// // // // // // // //   //     if (searchText) q.set("search", searchText);
// // // // // // // //   //     const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
// // // // // // // //   //     const data = await res.json();
// // // // // // // //   //     setParts(data);
// // // // // // // //   //     setFilteredParts(data);
// // // // // // // //   //   } catch (err) {
// // // // // // // //   //     console.error("Failed loading parts", err);
// // // // // // // //   //   } finally {
// // // // // // // //   //     setLoadingParts(false);
// // // // // // // //   //   }
// // // // // // // //   // }
// // // // // // // //   async function fetchPartsForCategory(category, searchText = "") {
// // // // // // // //   setLoadingParts(true);
// // // // // // // //   try {
// // // // // // // //     const q = new URLSearchParams();
// // // // // // // //     q.set("category", category._id);
// // // // // // // //     if (searchText) q.set("search", searchText);
// // // // // // // //     const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
// // // // // // // //     const data = await res.json();

// // // // // // // //     // Make sure it's always an array
// // // // // // // //     setParts(Array.isArray(data) ? data : []);
// // // // // // // //     setFilteredParts(Array.isArray(data) ? data : []);
// // // // // // // //   } catch (err) {
// // // // // // // //     console.error("Failed loading parts", err);
// // // // // // // //     setParts([]);
// // // // // // // //     setFilteredParts([]);
// // // // // // // //   } finally {
// // // // // // // //     setLoadingParts(false);
// // // // // // // //   }
// // // // // // // // }

// // // // // // // //   // const handleVinDecode = async () => {
// // // // // // // //   //   if (!vin) return alert("Enter VIN");
// // // // // // // //   //   try {
// // // // // // // //   //     const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // // // // // // //   //     const json = await res.json();
// // // // // // // //   //     setVinData(json.vinData || json);
// // // // // // // //   //     if (json.relevantParts) {
// // // // // // // //   //       setParts(json.relevantParts);
// // // // // // // //   //       setFilteredParts(json.relevantParts);
// // // // // // // //   //     }
// // // // // // // //   //   } catch (err) {
// // // // // // // //   //     console.error(err);
// // // // // // // //   //     alert("VIN decode failed");
// // // // // // // //   //   }
// // // // // // // //   // };

// // // // // // // //   const handleVinDecode = async () => {
// // // // // // // //   if (!vin) return alert("Enter VIN");
// // // // // // // //   try {
// // // // // // // //     const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // // // // // // //     const json = await res.json();

// // // // // // // //     // Only use relevantParts if it's an array
// // // // // // // //     const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];

// // // // // // // //     setParts(partsData);
// // // // // // // //     setFilteredParts(partsData);
// // // // // // // //   } catch (err) {
// // // // // // // //     console.error(err);
// // // // // // // //     setParts([]);
// // // // // // // //     setFilteredParts([]);
// // // // // // // //     alert("VIN decode failed");
// // // // // // // //   }
// // // // // // // // };

// // // // // // // //   function handleAddToCart(part) {
// // // // // // // //     const existing = cart.find((i) => i._id === part._id);
// // // // // // // //     let updated;
// // // // // // // //     if (existing) {
// // // // // // // //       updated = cart.map((i) =>
// // // // // // // //         i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i
// // // // // // // //       );
// // // // // // // //     } else {
// // // // // // // //       updated = [...cart, { ...part, quantity: 1 }];
// // // // // // // //     }
// // // // // // // //     setCart(updated);
// // // // // // // //     alert(`${part.partName} added to cart`);
// // // // // // // //   }

// // // // // // // //   function handleRemoveFromCart(id) {
// // // // // // // //     setCart(cart.filter((item) => item._id !== id));
// // // // // // // //   }

// // // // // // // //   function updateQuantity(id, qty) {
// // // // // // // //     if (qty < 1) return;
// // // // // // // //     setCart(cart.map((item) => (item._id === id ? { ...item, quantity: qty } : item)));
// // // // // // // //   }
// // // // // // // //   function handleGoToCheckout() {
// // // // // // // //     navigate("/checkout", { state: { cart } });
// // // // // // // //   }

// // // // // // // //   // Apply price filter
// // // // // // // //   function applyPriceFilter() {
// // // // // // // //     const min = parseFloat(priceFilter.min) || 0;
// // // // // // // //     const max = parseFloat(priceFilter.max) || Infinity;
// // // // // // // //     const filtered = parts.filter(
// // // // // // // //       (p) => p.price >= min && p.price <= max
// // // // // // // //     );
// // // // // // // //     setFilteredParts(filtered);
// // // // // // // //     setCurrentPage(1);
// // // // // // // //   }

// // // // // // // //   // Pagination logic
// // // // // // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // // // // // //   // const paginatedParts = filteredParts.slice(
// // // // // // // //   //   startIndex,
// // // // // // // //   //   startIndex + itemsPerPage
// // // // // // // //   // );
// // // // // // // //   // const totalPages = Math.ceil(filteredParts.length / itemsPerPage);
// // // // // // // // const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];

// // // // // // // // const paginatedParts = safeFilteredParts.slice(
// // // // // // // //   startIndex,
// // // // // // // //   startIndex + itemsPerPage
// // // // // // // // );

// // // // // // // // const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);
// // // // // // // //   return (



// // // // // // // //     <div style={{ display: "flex", height: "100%" }}>
// // // // // // // //       {/* Sidebar */}
// // // // // // // //       <aside
// // // // // // // //         style={{
// // // // // // // //           width: 260,
// // // // // // // //           borderRight: "1px solid #eee",
// // // // // // // //           padding: 16,
// // // // // // // //           height: "100vh",
// // // // // // // //           overflowY: "auto",
// // // // // // // //         }}
// // // // // // // //       >
// // // // // // // //         <h3>Categories</h3>
// // // // // // // //         <ul style={{ listStyle: "none", padding: 0 }}>
// // // // // // // //           {categories.map((cat) => (
// // // // // // // //             <li
// // // // // // // //               key={cat._id}
// // // // // // // //               style={{
// // // // // // // //                 padding: "8px 6px",
// // // // // // // //                 cursor: "pointer",
// // // // // // // //                 background:
// // // // // // // //                   selectedCat?._id === cat._id ? "#f0f8ff" : "transparent",
// // // // // // // //                 borderRadius: 6,
// // // // // // // //                 marginBottom: 6,
// // // // // // // //               }}
// // // // // // // //               onClick={() => setSelectedCat(cat)}
// // // // // // // //             >
// // // // // // // //               {cat.name}
// // // // // // // //             </li>
// // // // // // // //           ))}
// // // // // // // //         </ul>
// // // // // // // //       </aside>

// // // // // // // //       {/* Main */}
// // // // // // // //       <main style={{ flex: 1, padding: 20, position: "relative" }}>
// // // // // // // //         {/* Top bar with search + checkout */}
// // // // // // // //         <div
// // // // // // // //           style={{
// // // // // // // //             display: "flex",
// // // // // // // //             justifyContent: "space-between",
// // // // // // // //             alignItems: "center",
// // // // // // // //             marginBottom: 20,
// // // // // // // //           }}
// // // // // // // //         >
// // // // // // // //           <div style={{ flex: 1, textAlign: "center" }}>
// // // // // // // //             <input
// // // // // // // //               placeholder="Search parts..."
// // // // // // // //               value={search}
// // // // // // // //               // onChange={(e) => {
// // // // // // // //               //   setSearch(e.target.value);
// // // // // // // //               //   fetchPartsForCategory(selectedCat, e.target.value);
// // // // // // // //               // }}
// // // // // // // //               onChange={(e) => {
// // // // // // // //                 const value = e.target.value;
// // // // // // // //                 setSearch(value);

// // // // // // // //                 if (selectedCat) {
// // // // // // // //                   fetchPartsForCategory(selectedCat, value);
// // // // // // // //                 }
// // // // // // // //               }}
// // // // // // // //               style={{
// // // // // // // //                 padding: 10,
// // // // // // // //                 width: "60%",
// // // // // // // //                 border: "1px solid #ccc",
// // // // // // // //                 borderRadius: 6,
// // // // // // // //               }}
// // // // // // // //             />
// // // // // // // //           </div>

// // // // // // // //           <button
// // // // // // // //             onClick={handleGoToCheckout}
// // // // // // // //             style={{
// // // // // // // //               background: "#ff8c00",
// // // // // // // //               color: "#fff",
// // // // // // // //               border: "none",
// // // // // // // //               padding: "10px 20px",
// // // // // // // //               borderRadius: 6,
// // // // // // // //               cursor: "pointer",
// // // // // // // //               fontSize: 16,
// // // // // // // //             }}
// // // // // // // //           >
// // // // // // // //             Go to Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// // // // // // // //           </button>

// // // // // // // //         </div>

// // // // // // // //         {/* VIN + Price filter */}
// // // // // // // //         <div style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
// // // // // // // //           <div style={{ flex: 1 }}>
// // // // // // // //             <input
// // // // // // // //               placeholder="Enter VIN to decode"
// // // // // // // //               value={vin}
// // // // // // // //               onChange={(e) => setVin(e.target.value)}
// // // // // // // //               style={{ padding: 8, width: "60%", marginRight: 8 }}
// // // // // // // //             />
// // // // // // // //             <button onClick={handleVinDecode} style={{ padding: "8px 12px" }}>
// // // // // // // //               Decode VIN
// // // // // // // //             </button>

// // // // // // // //             {/* {vinData && (
// // // // // // // //               <div
// // // // // // // //                 style={{
// // // // // // // //                   marginTop: 12,
// // // // // // // //                   background: "#fafafa",
// // // // // // // //                   padding: 8,
// // // // // // // //                   borderRadius: 6,
// // // // // // // //                 }}
// // // // // // // //               >
// // // // // // // //                 <strong>VIN Data:</strong>
// // // // // // // //                 <pre
// // // // // // // //                   style={{ whiteSpace: "pre-wrap", fontSize: 12 }}
// // // // // // // //                 >{JSON.stringify(vinData, null, 2)}</pre>
// // // // // // // //               </div>
// // // // // // // //             )} */}
// // // // // // // //             {!loadingParts && filteredParts.length === 0 && (
// // // // // // // //               <p style={{ textAlign: "center", marginTop: 40, fontSize: 16 }}>
// // // // // // // //                 ❌ No matching parts found
// // // // // // // //               </p>
// // // // // // // //             )}
// // // // // // // //           </div>

// // // // // // // //           {/* Price filter */}
// // // // // // // //           <div style={{ minWidth: 300 }}>
// // // // // // // //             <h4>Filter by Price</h4>
// // // // // // // //             <div style={{ display: "flex", gap: 8 }}>
// // // // // // // //               <input
// // // // // // // //                 type="number"
// // // // // // // //                 placeholder="Min"
// // // // // // // //                 value={priceFilter.min}
// // // // // // // //                 onChange={(e) =>
// // // // // // // //                   setPriceFilter({ ...priceFilter, min: e.target.value })
// // // // // // // //                 }
// // // // // // // //                 style={{ padding: 6, width: "45%" }}
// // // // // // // //               />
// // // // // // // //               <input
// // // // // // // //                 type="number"
// // // // // // // //                 placeholder="Max"
// // // // // // // //                 value={priceFilter.max}
// // // // // // // //                 onChange={(e) =>
// // // // // // // //                   setPriceFilter({ ...priceFilter, max: e.target.value })
// // // // // // // //                 }
// // // // // // // //                 style={{ padding: 6, width: "45%" }}
// // // // // // // //               />
// // // // // // // //               <button
// // // // // // // //                 onClick={applyPriceFilter}
// // // // // // // //                 style={{
// // // // // // // //                   background: "#007bff",
// // // // // // // //                   color: "#fff",
// // // // // // // //                   border: "none",
// // // // // // // //                   padding: "6px 12px",
// // // // // // // //                   borderRadius: 6,
// // // // // // // //                   cursor: "pointer",
// // // // // // // //                 }}
// // // // // // // //               >
// // // // // // // //                 Apply
// // // // // // // //               </button>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         </div>

// // // // // // // //         <hr style={{ margin: "16px 0" }} />

// // // // // // // //         {loadingParts ? (
// // // // // // // //           <p>Loading parts…</p>
// // // // // // // //         ) : (
// // // // // // // //           <>
// // // // // // // //             <div
// // // // // // // //               style={{
// // // // // // // //                 display: "grid",
// // // // // // // //                 gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
// // // // // // // //                 gap: 18,
// // // // // // // //               }}
// // // // // // // //             >
// // // // // // // //               {paginatedParts.map((p) => (
// // // // // // // //                 <div
// // // // // // // //                   key={p._id}
// // // // // // // //                   style={{
// // // // // // // //                     border: "1px solid #eee",
// // // // // // // //                     borderRadius: 8,
// // // // // // // //                     overflow: "hidden",
// // // // // // // //                     background: "#fff",
// // // // // // // //                     display: "flex",
// // // // // // // //                     flexDirection: "column",
// // // // // // // //                   }}
// // // // // // // //                 >
// // // // // // // //                   {/* Image */}
// // // // // // // //                   <div
// // // // // // // //                     style={{
// // // // // // // //                       width: "100%",
// // // // // // // //                       height: 180,
// // // // // // // //                       background: "#f9f9f9",
// // // // // // // //                       display: "flex",
// // // // // // // //                       justifyContent: "center",
// // // // // // // //                       alignItems: "center",
// // // // // // // //                     }}
// // // // // // // //                   >
// // // // // // // //                     {/* <img
// // // // // // // //                       src={p.images?.[0] || "https://via.placeholder.com/400x300"}
// // // // // // // //                       alt={p.partName}
// // // // // // // //                       style={{
// // // // // // // //                         maxWidth: "100%",
// // // // // // // //                         maxHeight: "100%",
// // // // // // // //                         objectFit: "contain",
// // // // // // // //                       }}
// // // // // // // //                     /> */}
// // // // // // // //                     <img
// // // // // // // //                       src={
// // // // // // // //                         p.images?.[0]
// // // // // // // //                           ? `http://localhost:6003/uploads/${p.images[0]}`
// // // // // // // //                           : "https://via.placeholder.com/400x300"
// // // // // // // //                       }
// // // // // // // //                       alt={p.partName}
// // // // // // // //                       style={{
// // // // // // // //                         maxWidth: "100%",
// // // // // // // //                         maxHeight: "100%",
// // // // // // // //                         objectFit: "contain",
// // // // // // // //                       }}
// // // // // // // //                     />
// // // // // // // //                   </div>

// // // // // // // //                   {/* Details */}
// // // // // // // //                   <div style={{ padding: 12, flexGrow: 1 }}>
// // // // // // // //                     <h4>{p.partName}</h4>
// // // // // // // //                     <p><strong>Brand:</strong> {p.brand}</p>
// // // // // // // //                     <p><strong>Price:</strong> {p.price} {p.currency}</p>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Buttons */}
// // // // // // // //                   <div
// // // // // // // //                     style={{
// // // // // // // //                       display: "flex",
// // // // // // // //                       justifyContent: "space-between",
// // // // // // // //                       gap: 8,
// // // // // // // //                       padding: "10px",
// // // // // // // //                     }}
// // // // // // // //                   >
// // // // // // // //                     <button
// // // // // // // //                       onClick={() => navigate(`/part/${p._id}`)}
// // // // // // // //                       style={{
// // // // // // // //                         background: "#007bff",
// // // // // // // //                         color: "#fff",
// // // // // // // //                         border: "none",
// // // // // // // //                         padding: "8px 12px",
// // // // // // // //                         borderRadius: 6,
// // // // // // // //                         cursor: "pointer",
// // // // // // // //                         flex: 1,
// // // // // // // //                       }}
// // // // // // // //                     >
// // // // // // // //                       View Details
// // // // // // // //                     </button>

// // // // // // // //                     <button
// // // // // // // //                       onClick={() => handleAddToCart(p)}
// // // // // // // //                       style={{
// // // // // // // //                         background: "#28a745",
// // // // // // // //                         color: "#fff",
// // // // // // // //                         border: "none",
// // // // // // // //                         padding: "8px 12px",
// // // // // // // //                         borderRadius: 6,
// // // // // // // //                         cursor: "pointer",
// // // // // // // //                         flex: 1,
// // // // // // // //                       }}
// // // // // // // //                     >
// // // // // // // //                       Add to Cart
// // // // // // // //                     </button>
// // // // // // // //                   </div>
// // // // // // // //                 </div>
// // // // // // // //               ))}
// // // // // // // //             </div>

// // // // // // // //             {/* Pagination */}
// // // // // // // //             {totalPages > 1 && (
// // // // // // // //               <div style={{ textAlign: "center", marginTop: 20 }}>
// // // // // // // //                 <button
// // // // // // // //                   disabled={currentPage === 1}
// // // // // // // //                   onClick={() => setCurrentPage(currentPage - 1)}
// // // // // // // //                   style={{ marginRight: 10 }}
// // // // // // // //                 >
// // // // // // // //                   Prev
// // // // // // // //                 </button>
// // // // // // // //                 <span>
// // // // // // // //                   Page {currentPage} of {totalPages}
// // // // // // // //                 </span>
// // // // // // // //                 <button
// // // // // // // //                   disabled={currentPage === totalPages}
// // // // // // // //                   onClick={() => setCurrentPage(currentPage + 1)}
// // // // // // // //                   style={{ marginLeft: 10 }}
// // // // // // // //                 >
// // // // // // // //                   Next
// // // // // // // //                 </button>
// // // // // // // //               </div>
// // // // // // // //             )}
// // // // // // // //           </>
// // // // // // // //         )}
// // // // // // // //       </main>
// // // // // // // //     </div>

// // // // // // // //   );
// // // // // // // // }


// // // // // // // // // src/pages/CategoryPage.js
// // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // import { useNavigate, useLocation } from "react-router-dom";

// // // // // // // // const CACHE_KEY = "parts_cache_v1";

// // // // // // // // export default function CategoryPage() {
// // // // // // // //   const navigate = useNavigate();
// // // // // // // //   const location = useLocation();

// // // // // // // //   const [categories, setCategories] = useState([]);
// // // // // // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // // // // // //   const [parts, setParts] = useState([]);
// // // // // // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // //   const [vin, setVin] = useState("");
// // // // // // // //   const [loadingParts, setLoadingParts] = useState(false);

// // // // // // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // // // // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // // // // //   const itemsPerPage = 50;

// // // // // // // //   /* =========================
// // // // // // // //      CART (per user)
// // // // // // // //   ========================= */
// // // // // // // //   const [cart, setCart] = useState(() => {
// // // // // // // //     if (location.state?.cart?.length) return location.state.cart;

// // // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // // // // //     return JSON.parse(localStorage.getItem(key)) || [];
// // // // // // // //   });

// // // // // // // //   useEffect(() => {
// // // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // // // // //     localStorage.setItem(key, JSON.stringify(cart));
// // // // // // // //   }, [cart]);

// // // // // // // //   /* =========================
// // // // // // // //      INITIAL LOAD + CACHE
// // // // // // // //   ========================= */
// // // // // // // //   useEffect(() => {
// // // // // // // //     const cached = localStorage.getItem(CACHE_KEY);

// // // // // // // //     if (cached) {
// // // // // // // //       const parsed = JSON.parse(cached);
// // // // // // // //       setCategories(parsed.categories || []);
// // // // // // // //       setParts(parsed.parts || []);
// // // // // // // //       setFilteredParts(parsed.parts || []);
// // // // // // // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // // // // // // //     } else {
// // // // // // // //       fetchCategoriesAndParts();
// // // // // // // //     }
// // // // // // // //   }, []);

// // // // // // // //   async function fetchCategoriesAndParts() {
// // // // // // // //     setLoadingParts(true);
// // // // // // // //     try {
// // // // // // // //       const [catRes, partRes] = await Promise.all([
// // // // // // // //         fetch("http://localhost:6003/api/categories"),
// // // // // // // //         fetch("http://localhost:6003/api/parts")
// // // // // // // //       ]);

// // // // // // // //       const categoriesData = await catRes.json();
// // // // // // // //       const partsData = await partRes.json();

// // // // // // // //       setCategories(categoriesData);
// // // // // // // //       setParts(partsData);
// // // // // // // //       setFilteredParts(partsData);
// // // // // // // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // // // // // // //       localStorage.setItem(
// // // // // // // //         CACHE_KEY,
// // // // // // // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // // // // // // //       );
// // // // // // // //     } catch (err) {
// // // // // // // //       console.error("Failed loading data", err);
// // // // // // // //     } finally {
// // // // // // // //       setLoadingParts(false);
// // // // // // // //     }
// // // // // // // //   }

// // // // // // // //   /* =========================
// // // // // // // //      FILTERING (NO API CALLS)
// // // // // // // //   ========================= */
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (!selectedCat) return;

// // // // // // // //     let data = parts.filter(
// // // // // // // //       p =>
// // // // // // // //         p.category === selectedCat._id ||
// // // // // // // //         p.category?._id === selectedCat._id
// // // // // // // //     );

// // // // // // // //     if (search.trim()) {
// // // // // // // //       const term = search.toLowerCase();
// // // // // // // //       data = data.filter(
// // // // // // // //         p =>
// // // // // // // //           p.partName?.toLowerCase().includes(term) ||
// // // // // // // //           p.brand?.toLowerCase().includes(term) ||
// // // // // // // //           p.partNumber?.toLowerCase().includes(term) ||
// // // // // // // //           p.oemNumber?.toLowerCase().includes(term) ||
// // // // // // // //           p.make?.toLowerCase().includes(term) ||
// // // // // // // //           p.model?.toLowerCase().includes(term)
// // // // // // // //       );
// // // // // // // //     }

// // // // // // // //     setFilteredParts(data);
// // // // // // // //     setCurrentPage(1);
// // // // // // // //   }, [selectedCat, search, parts]);

// // // // // // // //   /* =========================
// // // // // // // //      VIN DECODE (FILTER ONLY)
// // // // // // // //   ========================= */
// // // // // // // //   const handleVinDecode = async () => {
// // // // // // // //     if (!vin) return alert("Enter VIN");

// // // // // // // //     try {
// // // // // // // //       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // // // // // // //       const data = await res.json();
// // // // // // // //       const term = `${data.make} ${data.model} ${data.year}`.toLowerCase();
// // // // // // // //       setSearch(term);
// // // // // // // //     } catch {
// // // // // // // //       alert("VIN decode failed");
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   /* =========================
// // // // // // // //      CART HELPERS
// // // // // // // //   ========================= */
// // // // // // // //   function handleAddToCart(part) {
// // // // // // // //     const existing = cart.find(i => i._id === part._id);
// // // // // // // //     setCart(
// // // // // // // //       existing
// // // // // // // //         ? cart.map(i =>
// // // // // // // //             i._id === part._id
// // // // // // // //               ? { ...i, quantity: (i.quantity || 1) + 1 }
// // // // // // // //               : i
// // // // // // // //           )
// // // // // // // //         : [...cart, { ...part, quantity: 1 }]
// // // // // // // //     );
// // // // // // // //   }

// // // // // // // //   function applyPriceFilter() {
// // // // // // // //     const min = Number(priceFilter.min) || 0;
// // // // // // // //     const max = Number(priceFilter.max) || Infinity;
// // // // // // // //     setFilteredParts(
// // // // // // // //       parts.filter(p => p.price >= min && p.price <= max)
// // // // // // // //     );
// // // // // // // //     setCurrentPage(1);
// // // // // // // //   }

// // // // // // // //   /* =========================
// // // // // // // //      PAGINATION
// // // // // // // //   ========================= */
// // // // // // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // // // // // //   const paginatedParts = filteredParts.slice(
// // // // // // // //     startIndex,
// // // // // // // //     startIndex + itemsPerPage
// // // // // // // //   );
// // // // // // // //   const totalPages = Math.ceil(filteredParts.length / itemsPerPage);

// // // // // // // //   /* =========================
// // // // // // // //      UI
// // // // // // // //   ========================= */
// // // // // // // //   return (
// // // // // // // //     <div style={{ display: "flex", minHeight: "100vh", background: "#f4f4f4" }}>
// // // // // // // //       {/* SIDEBAR */}
// // // // // // // //       <aside style={{
// // // // // // // //         width: 260,
// // // // // // // //         background: "#111",
// // // // // // // //         color: "#fff",
// // // // // // // //         padding: 16
// // // // // // // //       }}>
// // // // // // // //         <h3 style={{ color: "#e11d48" }}>Categories</h3>
// // // // // // // //         <ul style={{ listStyle: "none", padding: 0 }}>
// // // // // // // //           {categories.map(cat => (
// // // // // // // //             <li
// // // // // // // //               key={cat._id}
// // // // // // // //               onClick={() => setSelectedCat(cat)}
// // // // // // // //               style={{
// // // // // // // //                 padding: 10,
// // // // // // // //                 marginBottom: 6,
// // // // // // // //                 cursor: "pointer",
// // // // // // // //                 borderRadius: 6,
// // // // // // // //                 background:
// // // // // // // //                   selectedCat?._id === cat._id ? "#e11d48" : "#222"
// // // // // // // //               }}
// // // // // // // //             >
// // // // // // // //               {cat.name}
// // // // // // // //             </li>
// // // // // // // //           ))}
// // // // // // // //         </ul>
// // // // // // // //       </aside>

// // // // // // // //       {/* MAIN */}
// // // // // // // //       <main style={{ flex: 1, padding: 20 }}>
// // // // // // // //         {/* TOP BAR */}
// // // // // // // //         <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
// // // // // // // //           <input
// // // // // // // //             value={search}
// // // // // // // //             onChange={e => setSearch(e.target.value)}
// // // // // // // //             placeholder="Search parts..."
// // // // // // // //             style={{
// // // // // // // //               flex: 1,
// // // // // // // //               padding: 10,
// // // // // // // //               border: "2px solid #111"
// // // // // // // //             }}
// // // // // // // //           />
// // // // // // // //           <button
// // // // // // // //             onClick={() => navigate("/checkout", { state: { cart } })}
// // // // // // // //             style={{
// // // // // // // //               background: "#e11d48",
// // // // // // // //               color: "#fff",
// // // // // // // //               border: "none",
// // // // // // // //               padding: "10px 20px"
// // // // // // // //             }}
// // // // // // // //           >
// // // // // // // //             Checkout ({cart.reduce((s, i) => s + (i.quantity || 1), 0)})
// // // // // // // //           </button>
// // // // // // // //         </div>

// // // // // // // //         {/* VIN + PRICE */}
// // // // // // // //         <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
// // // // // // // //           <div>
// // // // // // // //             <input
// // // // // // // //               value={vin}
// // // // // // // //               onChange={e => setVin(e.target.value)}
// // // // // // // //               placeholder="VIN"
// // // // // // // //               style={{ padding: 8, marginRight: 6 }}
// // // // // // // //             />
// // // // // // // //             <button onClick={handleVinDecode}>Decode</button>
// // // // // // // //           </div>

// // // // // // // //           <div>
// // // // // // // //             <input
// // // // // // // //               type="number"
// // // // // // // //               placeholder="Min"
// // // // // // // //               value={priceFilter.min}
// // // // // // // //               onChange={e =>
// // // // // // // //                 setPriceFilter({ ...priceFilter, min: e.target.value })
// // // // // // // //               }
// // // // // // // //             />
// // // // // // // //             <input
// // // // // // // //               type="number"
// // // // // // // //               placeholder="Max"
// // // // // // // //               value={priceFilter.max}
// // // // // // // //               onChange={e =>
// // // // // // // //                 setPriceFilter({ ...priceFilter, max: e.target.value })
// // // // // // // //               }
// // // // // // // //             />
// // // // // // // //             <button onClick={applyPriceFilter}>Apply</button>
// // // // // // // //           </div>
// // // // // // // //         </div>

// // // // // // // //         {/* GRID */}
// // // // // // // //         {loadingParts ? (
// // // // // // // //           <p>Loading…</p>
// // // // // // // //         ) : (
// // // // // // // //           <div style={{
// // // // // // // //             display: "grid",
// // // // // // // //             gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))",
// // // // // // // //             gap: 16
// // // // // // // //           }}>
// // // // // // // //             {paginatedParts.map(p => (
// // // // // // // //               <div key={p._id} style={{
// // // // // // // //                 background: "#fff",
// // // // // // // //                 border: "1px solid #ccc",
// // // // // // // //                 borderRadius: 8
// // // // // // // //               }}>
// // // // // // // //                 <img
// // // // // // // //                   src={
// // // // // // // //                     p.images?.[0]
// // // // // // // //                       ? `http://localhost:6003/uploads/${p.images[0]}`
// // // // // // // //                       : "https://via.placeholder.com/300"
// // // // // // // //                   }
// // // // // // // //                   alt=""
// // // // // // // //                   style={{ width: "100%", height: 180, objectFit: "contain" }}
// // // // // // // //                 />
// // // // // // // //                 <div style={{ padding: 12 }}>
// // // // // // // //                   <h4>{p.partName}</h4>
// // // // // // // //                   <p>{p.brand}</p>
// // // // // // // //                   <p style={{ color: "#e11d48" }}>
// // // // // // // //                     ₹{p.price} {p.currency}
// // // // // // // //                   </p>
// // // // // // // //                   <button
// // // // // // // //                     onClick={() => handleAddToCart(p)}
// // // // // // // //                     style={{
// // // // // // // //                       width: "100%",
// // // // // // // //                       background: "#111",
// // // // // // // //                       color: "#fff",
// // // // // // // //                       padding: 8
// // // // // // // //                     }}
// // // // // // // //                   >
// // // // // // // //                     Add to Cart
// // // // // // // //                   </button>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //             ))}
// // // // // // // //           </div>
// // // // // // // //         )}

// // // // // // // //         {/* PAGINATION */}
// // // // // // // //         {totalPages > 1 && (
// // // // // // // //           <div style={{ marginTop: 20 }}>
// // // // // // // //             <button disabled={currentPage === 1}
// // // // // // // //               onClick={() => setCurrentPage(p => p - 1)}>Prev</button>
// // // // // // // //             <span style={{ margin: "0 10px" }}>
// // // // // // // //               Page {currentPage} of {totalPages}
// // // // // // // //             </span>
// // // // // // // //             <button disabled={currentPage === totalPages}
// // // // // // // //               onClick={() => setCurrentPage(p => p + 1)}>Next</button>
// // // // // // // //           </div>
// // // // // // // //         )}
// // // // // // // //       </main>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // // // src/pages/CategoryPage.js
// // // // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // // // import { useNavigate, useLocation } from "react-router-dom";

// // // // // // // // // export default function CategoryPage() {
// // // // // // // // //   const PICKUP_CACHE_KEY = "pickup_parts_cache";

// // // // // // // // //   const [categories, setCategories] = useState([]);
// // // // // // // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // // // // // // //   const [parts, setParts] = useState([]);
// // // // // // // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // // //   const [vin, setVin] = useState("");
// // // // // // // // //   const [loadingParts, setLoadingParts] = useState(false);

// // // // // // // // //   const location = useLocation();
// // // // // // // // //   const navigate = useNavigate();
// // // // // // // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // // // // // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // // // // // //   const itemsPerPage = 50;

// // // // // // // // //   // Cart: priority from navigation → localStorage
// // // // // // // // //   const [cart, setCart] = useState(() => {
// // // // // // // // //     if (location.state?.cart?.length > 0) return location.state.cart;

// // // // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // // // //     const userCartKey = user ? `cart_${user.email}` : "cart_guest";
// // // // // // // // //     return JSON.parse(localStorage.getItem(userCartKey)) || [];
// // // // // // // // //   });

// // // // // // // // //   // Persist cart per user
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // // // //     const userCartKey = user ? `cart_${user.email}` : "cart_guest";
// // // // // // // // //     localStorage.setItem(userCartKey, JSON.stringify(cart));
// // // // // // // // //   }, [cart]);

// // // // // // // // //   // Load from cache or fetch
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const cached = localStorage.getItem(PICKUP_CACHE_KEY);

// // // // // // // // //     if (cached) {
// // // // // // // // //       const parsed = JSON.parse(cached);
// // // // // // // // //       setCategories(parsed.categories || []);
// // // // // // // // //       setParts(parsed.parts || []);
// // // // // // // // //       setFilteredParts(parsed.parts || []);
// // // // // // // // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // // // // // // // //     } else {
// // // // // // // // //       fetchCategoriesAndParts();
// // // // // // // // //     }
// // // // // // // // //   }, []);

// // // // // // // // //   async function fetchCategoriesAndParts() {
// // // // // // // // //     setLoadingParts(true);
// // // // // // // // //     try {
// // // // // // // // //       const catRes = await fetch("http://localhost:6003/api/pickup/categories");
// // // // // // // // //       const categoriesData = await catRes.json();

// // // // // // // // //       const partsRes = await fetch("http://localhost:6003/api/pickup/parts");
// // // // // // // // //       const partsData = await partsRes.json();

// // // // // // // // //       setCategories(categoriesData);
// // // // // // // // //       setParts(partsData);
// // // // // // // // //       setFilteredParts(partsData);

// // // // // // // // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // // // // // // // //       // Cache data
// // // // // // // // //       localStorage.setItem(
// // // // // // // // //         PICKUP_CACHE_KEY,
// // // // // // // // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // // // // // // // //       );
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error("Failed loading pickup data", err);
// // // // // // // // //     } finally {
// // // // // // // // //       setLoadingParts(false);
// // // // // // // // //     }
// // // // // // // // //   }

// // // // // // // // //   // Filter by category + search + price
// // // // // // // // //   useEffect(() => {
// // // // // // // // //     if (!selectedCat) return;

// // // // // // // // //     let data = parts.filter(
// // // // // // // // //       (p) =>
// // // // // // // // //         p.category === selectedCat._id || p.category?._id === selectedCat._id
// // // // // // // // //     );

// // // // // // // // //     if (search.trim()) {
// // // // // // // // //       const term = search.toLowerCase();
// // // // // // // // //       data = data.filter(
// // // // // // // // //         (p) =>
// // // // // // // // //           p.partName?.toLowerCase().includes(term) ||
// // // // // // // // //           p.brand?.toLowerCase().includes(term) ||
// // // // // // // // //           p.partNumber?.toLowerCase().includes(term) ||
// // // // // // // // //           p.oemNumber?.toLowerCase().includes(term) ||
// // // // // // // // //           p.make?.toLowerCase().includes(term) ||
// // // // // // // // //           p.model?.toLowerCase().includes(term)
// // // // // // // // //       );
// // // // // // // // //     }

// // // // // // // // //     const min = parseFloat(priceFilter.min) || 0;
// // // // // // // // //     const max = parseFloat(priceFilter.max) || Infinity;
// // // // // // // // //     data = data.filter((p) => Number(p.price) >= min && Number(p.price) <= max);

// // // // // // // // //     setFilteredParts(data);
// // // // // // // // //     setCurrentPage(1);
// // // // // // // // //   }, [selectedCat, search, parts, priceFilter]);

// // // // // // // // //   const handleVinDecode = async () => {
// // // // // // // // //     if (!vin) return alert("Enter VIN");
// // // // // // // // //     try {
// // // // // // // // //       const res = await fetch(`http://localhost:6003/api/decode-vin/${vin}`);
// // // // // // // // //       const json = await res.json();
// // // // // // // // //       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
// // // // // // // // //       setParts(partsData);
// // // // // // // // //       setFilteredParts(partsData);
// // // // // // // // //     } catch (err) {
// // // // // // // // //       console.error(err);
// // // // // // // // //       setParts([]);
// // // // // // // // //       setFilteredParts([]);
// // // // // // // // //       alert("VIN decode failed");
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const handleAddToCart = (part) => {
// // // // // // // // //     const existing = cart.find((i) => i._id === part._id);
// // // // // // // // //     const updated = existing
// // // // // // // // //       ? cart.map((i) =>
// // // // // // // // //           i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i
// // // // // // // // //         )
// // // // // // // // //       : [...cart, { ...part, quantity: 1 }];
// // // // // // // // //     setCart(updated);
// // // // // // // // //   };

// // // // // // // // //   const handleGoToCheckout = () => navigate("/checkout", { state: { cart } });

// // // // // // // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // // // // // // //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// // // // // // // // //   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
// // // // // // // // //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// // // // // // // // //   return (
// // // // // // // // //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// // // // // // // // //       {/* Sidebar */}
// // // // // // // // //       <aside className="w-full md:w-64 bg-gray-100 p-4">
// // // // // // // // //         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
// // // // // // // // //         <ul className="space-y-2">
// // // // // // // // //           {categories.map((cat) => (
// // // // // // // // //             <li
// // // // // // // // //               key={cat._id}
// // // // // // // // //               className={`p-2 rounded cursor-pointer ${
// // // // // // // // //                 selectedCat?._id === cat._id ? "bg-red-200 font-semibold" : "hover:bg-gray-200"
// // // // // // // // //               }`}
// // // // // // // // //               onClick={() => setSelectedCat(cat)}
// // // // // // // // //             >
// // // // // // // // //               {cat.name}
// // // // // // // // //             </li>
// // // // // // // // //           ))}
// // // // // // // // //         </ul>
// // // // // // // // //       </aside>

// // // // // // // // //       {/* Main */}
// // // // // // // // //       <main className="flex-1 p-4">
// // // // // // // // //         {/* Top bar */}
// // // // // // // // //         <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
// // // // // // // // //           <input
// // // // // // // // //             placeholder="Search parts..."
// // // // // // // // //             value={search}
// // // // // // // // //             onChange={(e) => setSearch(e.target.value)}
// // // // // // // // //             className="p-2 border border-gray-400 rounded w-full md:w-1/2"
// // // // // // // // //           />
// // // // // // // // //           <button
// // // // // // // // //             onClick={handleGoToCheckout}
// // // // // // // // //             className="bg-black text-white px-4 py-2 rounded mt-2 md:mt-0"
// // // // // // // // //           >
// // // // // // // // //             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// // // // // // // // //           </button>
// // // // // // // // //         </div>

// // // // // // // // //         {/* VIN + Price filter */}
// // // // // // // // //         <div className="flex flex-wrap justify-between gap-4 mb-4 items-center">
// // // // // // // // //           <div className="flex gap-2 items-center flex-wrap">
// // // // // // // // //             <input
// // // // // // // // //               placeholder="Enter VIN to decode"
// // // // // // // // //               value={vin}
// // // // // // // // //               onChange={(e) => setVin(e.target.value)}
// // // // // // // // //               className="p-2 border border-gray-400 rounded w-40"
// // // // // // // // //             />
// // // // // // // // //             <button
// // // // // // // // //               onClick={handleVinDecode}
// // // // // // // // //               className="bg-red-600 text-white px-4 py-2 rounded"
// // // // // // // // //             >
// // // // // // // // //               Decode VIN
// // // // // // // // //             </button>
// // // // // // // // //           </div>

// // // // // // // // //           <div className="flex gap-2 items-center flex-wrap">
// // // // // // // // //             <input
// // // // // // // // //               type="number"
// // // // // // // // //               placeholder="Min"
// // // // // // // // //               value={priceFilter.min}
// // // // // // // // //               onChange={(e) =>
// // // // // // // // //                 setPriceFilter({ ...priceFilter, min: e.target.value })
// // // // // // // // //               }
// // // // // // // // //               className="p-2 border border-gray-400 rounded w-24"
// // // // // // // // //             />
// // // // // // // // //             <input
// // // // // // // // //               type="number"
// // // // // // // // //               placeholder="Max"
// // // // // // // // //               value={priceFilter.max}
// // // // // // // // //               onChange={(e) =>
// // // // // // // // //                 setPriceFilter({ ...priceFilter, max: e.target.value })
// // // // // // // // //               }
// // // // // // // // //               className="p-2 border border-gray-400 rounded w-24"
// // // // // // // // //             />
// // // // // // // // //             <button
// // // // // // // // //               onClick={() => setCurrentPage(1)}
// // // // // // // // //               className="bg-black text-white px-4 py-2 rounded"
// // // // // // // // //             >
// // // // // // // // //               Apply
// // // // // // // // //             </button>
// // // // // // // // //           </div>
// // // // // // // // //         </div>

// // // // // // // // //         {/* Parts Grid */}
// // // // // // // // //         {loadingParts ? (
// // // // // // // // //           <p className="text-gray-700">Loading parts…</p>
// // // // // // // // //         ) : safeFilteredParts.length === 0 ? (
// // // // // // // // //           <p className="text-gray-700 text-center mt-8 text-lg">❌ No parts found</p>
// // // // // // // // //         ) : (
// // // // // // // // //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// // // // // // // // //             {paginatedParts.map((p) => (
// // // // // // // // //               <div
// // // // // // // // //                 key={p._id}
// // // // // // // // //                 className="border border-gray-300 rounded p-2 bg-white flex flex-col"
// // // // // // // // //               >
// // // // // // // // //                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
// // // // // // // // //                   <img
// // // // // // // // //                     src={
// // // // // // // // //                       p.images?.[0]
// // // // // // // // //                         ? `http://localhost:6003/uploads/${p.images[0]}`
// // // // // // // // //                         : "https://via.placeholder.com/300"
// // // // // // // // //                     }
// // // // // // // // //                     alt={p.partName}
// // // // // // // // //                     className="max-w-full max-h-full object-contain"
// // // // // // // // //                   />
// // // // // // // // //                 </div>
// // // // // // // // //                 <div className="flex-1 mt-2">
// // // // // // // // //                   <h4 className="font-bold text-lg text-black">{p.partName}</h4>
// // // // // // // // //                   <p className="text-gray-700">{p.brand}</p>
// // // // // // // // //                   <p className="text-red-600 font-semibold">
// // // // // // // // //                     ₹{p.price} {p.currency}
// // // // // // // // //                   </p>
// // // // // // // // //                 </div>
// // // // // // // // //                 <div className="flex gap-2 mt-2">
// // // // // // // // //                   <button
// // // // // // // // //                     onClick={() => navigate(`/part/${p._id}`, { state: { part: p } })}
// // // // // // // // //                     className="flex-1 bg-black text-white rounded py-1"
// // // // // // // // //                   >
// // // // // // // // //                     View Details
// // // // // // // // //                   </button>
// // // // // // // // //                   <button
// // // // // // // // //                     onClick={() => handleAddToCart(p)}
// // // // // // // // //                     className="flex-1 bg-red-600 text-white rounded py-1"
// // // // // // // // //                   >
// // // // // // // // //                     Add to Cart
// // // // // // // // //                   </button>
// // // // // // // // //                 </div>
// // // // // // // // //               </div>
// // // // // // // // //             ))}
// // // // // // // // //           </div>
// // // // // // // // //         )}

// // // // // // // // //         {/* Pagination */}
// // // // // // // // //         {totalPages > 1 && (
// // // // // // // // //           <div className="flex justify-center gap-4 mt-4 flex-wrap">
// // // // // // // // //             <button
// // // // // // // // //               disabled={currentPage === 1}
// // // // // // // // //               onClick={() => setCurrentPage((p) => p - 1)}
// // // // // // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50"
// // // // // // // // //             >
// // // // // // // // //               Prev
// // // // // // // // //             </button>
// // // // // // // // //             <span className="text-gray-700 mt-1">
// // // // // // // // //               Page {currentPage} of {totalPages}
// // // // // // // // //             </span>
// // // // // // // // //             <button
// // // // // // // // //               disabled={currentPage === totalPages}
// // // // // // // // //               onClick={() => setCurrentPage((p) => p + 1)}
// // // // // // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50"
// // // // // // // // //             >
// // // // // // // // //               Next
// // // // // // // // //             </button>
// // // // // // // // //           </div>
// // // // // // // // //         )}
// // // // // // // // //       </main>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }


// // // // // // // // src/pages/CategoryPage.js
// // // // // // // import React, { useEffect, useState } from "react";
// // // // // // // import { useNavigate, useLocation } from "react-router-dom";

// // // // // // // const CACHE_KEY = "parts_cache_v1";

// // // // // // // export default function CategoryPage() {
// // // // // // //   const navigate = useNavigate();
// // // // // // //   const location = useLocation();

// // // // // // //   const [categories, setCategories] = useState([]);
// // // // // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // // // // //   const [parts, setParts] = useState([]);
// // // // // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // // // // //   const [search, setSearch] = useState("");
// // // // // // //   const [vin, setVin] = useState("");
// // // // // // //   const [loadingParts, setLoadingParts] = useState(false);

// // // // // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // // // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // // // //   const itemsPerPage = 50;

// // // // // // //   /* =========================
// // // // // // //      CART (per user)
// // // // // // //   ========================= */
// // // // // // //   const [cart, setCart] = useState(() => {
// // // // // // //     if (location.state?.cart?.length) return location.state.cart;

// // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // // // //     return JSON.parse(localStorage.getItem(key)) || [];
// // // // // // //   });

// // // // // // //   useEffect(() => {
// // // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // // // //     localStorage.setItem(key, JSON.stringify(cart));
// // // // // // //   }, [cart]);

// // // // // // //   /* =========================
// // // // // // //      INITIAL LOAD + CACHE
// // // // // // //   ========================= */
// // // // // // //   useEffect(() => {
// // // // // // //     const cached = localStorage.getItem(CACHE_KEY);

// // // // // // //     if (cached) {
// // // // // // //       const parsed = JSON.parse(cached);
// // // // // // //       setCategories(parsed.categories || []);
// // // // // // //       setParts(parsed.parts || []);
// // // // // // //       setFilteredParts(parsed.parts || []);
// // // // // // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // // // // // //     } else {
// // // // // // //       fetchCategoriesAndParts();
// // // // // // //     }
// // // // // // //   }, []);

// // // // // // //   async function fetchCategoriesAndParts() {
// // // // // // //     setLoadingParts(true);
// // // // // // //     try {
// // // // // // //       const [catRes, partRes] = await Promise.all([
// // // // // // //         fetch("http://localhost:6003/api/categories"),
// // // // // // //         fetch("http://localhost:6003/api/parts")
// // // // // // //       ]);

// // // // // // //       const categoriesData = await catRes.json();
// // // // // // //       const partsData = await partRes.json();

// // // // // // //       setCategories(categoriesData);
// // // // // // //       setParts(partsData);
// // // // // // //       setFilteredParts(partsData);
// // // // // // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // // // // // //       localStorage.setItem(
// // // // // // //         CACHE_KEY,
// // // // // // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // // // // // //       );
// // // // // // //     } catch (err) {
// // // // // // //       console.error("Failed loading data", err);
// // // // // // //     } finally {
// // // // // // //       setLoadingParts(false);
// // // // // // //     }
// // // // // // //   }

// // // // // // //   /* =========================
// // // // // // //      FILTERING (NO API CALLS)
// // // // // // //   ========================= */
// // // // // // //   useEffect(() => {
// // // // // // //     if (!selectedCat) return;

// // // // // // //     let data = parts.filter(
// // // // // // //       p =>
// // // // // // //         p.category === selectedCat._id ||
// // // // // // //         p.category?._id === selectedCat._id
// // // // // // //     );

// // // // // // //     if (search.trim()) {
// // // // // // //       const term = search.toLowerCase();
// // // // // // //       data = data.filter(
// // // // // // //         p =>
// // // // // // //           p.partName?.toLowerCase().includes(term) ||
// // // // // // //           p.brand?.toLowerCase().includes(term) ||
// // // // // // //           p.partNumber?.toLowerCase().includes(term) ||
// // // // // // //           p.oemNumber?.toLowerCase().includes(term) ||
// // // // // // //           p.make?.toLowerCase().includes(term) ||
// // // // // // //           p.model?.toLowerCase().includes(term)
// // // // // // //       );
// // // // // // //     }

// // // // // // //     setFilteredParts(data);
// // // // // // //     setCurrentPage(1);
// // // // // // //   }, [selectedCat, search, parts]);

// // // // // // //   /* =========================
// // // // // // //      VIN DECODE
// // // // // // //   ========================= */
// // // // // // //   const handleVinDecode = async () => {
// // // // // // //     if (!vin) return alert("Enter VIN");

// // // // // // //     try {
// // // // // // //       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // // // // // //       const data = await res.json();
// // // // // // //       const term = `${data.make} ${data.model} ${data.year}`.toLowerCase();
// // // // // // //       setSearch(term);
// // // // // // //     } catch {
// // // // // // //       alert("VIN decode failed");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   /* =========================
// // // // // // //      CART HELPERS
// // // // // // //   ========================= */
// // // // // // //   function handleAddToCart(part) {
// // // // // // //     const existing = cart.find(i => i._id === part._id);
// // // // // // //     setCart(
// // // // // // //       existing
// // // // // // //         ? cart.map(i =>
// // // // // // //             i._id === part._id
// // // // // // //               ? { ...i, quantity: (i.quantity || 1) + 1 }
// // // // // // //               : i
// // // // // // //           )
// // // // // // //         : [...cart, { ...part, quantity: 1 }]
// // // // // // //     );
// // // // // // //   }

// // // // // // //   function applyPriceFilter() {
// // // // // // //     const min = Number(priceFilter.min) || 0;
// // // // // // //     const max = Number(priceFilter.max) || Infinity;
// // // // // // //     setFilteredParts(parts.filter(p => p.price >= min && p.price <= max));
// // // // // // //     setCurrentPage(1);
// // // // // // //   }

// // // // // // //   /* =========================
// // // // // // //      PAGINATION
// // // // // // //   ========================= */
// // // // // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // // // // //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// // // // // // //   const paginatedParts = safeFilteredParts.slice(
// // // // // // //     startIndex,
// // // // // // //     startIndex + itemsPerPage
// // // // // // //   );
// // // // // // //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// // // // // // //   return (
// // // // // // //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// // // // // // //       {/* Sidebar */}
// // // // // // //       <aside className="w-full md:w-64 bg-black text-white p-4">
// // // // // // //         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
// // // // // // //         <ul className="space-y-2">
// // // // // // //           {categories.map(cat => (
// // // // // // //             <li
// // // // // // //               key={cat._id}
// // // // // // //               onClick={() => setSelectedCat(cat)}
// // // // // // //               className={`p-2 rounded cursor-pointer ${
// // // // // // //                 selectedCat?._id === cat._id
// // // // // // //                   ? "bg-red-600 font-semibold"
// // // // // // //                   : "hover:bg-gray-700"
// // // // // // //               }`}
// // // // // // //             >
// // // // // // //               {cat.name}
// // // // // // //             </li>
// // // // // // //           ))}
// // // // // // //         </ul>
// // // // // // //       </aside>

// // // // // // //       {/* Main */}
// // // // // // //       <main className="flex-1 p-4">
// // // // // // //         {/* Top bar */}
// // // // // // //         <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
// // // // // // //           <input
// // // // // // //             value={search}
// // // // // // //             onChange={e => setSearch(e.target.value)}
// // // // // // //             placeholder="Search parts..."
// // // // // // //             className="p-2 border border-gray-400 rounded w-full md:w-1/2"
// // // // // // //           />
// // // // // // //           <button
// // // // // // //             onClick={() => navigate("/checkout", { state: { cart } })}
// // // // // // //             className="bg-red-600 text-white px-4 py-2 rounded mt-2 md:mt-0 hover:bg-red-700"
// // // // // // //           >
// // // // // // //             Checkout ({cart.reduce((s, i) => s + (i.quantity || 1), 0)})
// // // // // // //           </button>
// // // // // // //         </div>

// // // // // // //         {/* VIN + Price */}
// // // // // // //         <div className="flex flex-col sm:flex-row gap-4 mb-4">
// // // // // // //           <div className="flex gap-2 items-center">
// // // // // // //             <input
// // // // // // //               value={vin}
// // // // // // //               onChange={e => setVin(e.target.value)}
// // // // // // //               placeholder="VIN"
// // // // // // //               className="p-2 border border-gray-400 rounded"
// // // // // // //             />
// // // // // // //             <button
// // // // // // //               onClick={handleVinDecode}
// // // // // // //               className="px-3 py-2 bg-black text-white rounded hover:bg-gray-900"
// // // // // // //             >
// // // // // // //               Decode
// // // // // // //             </button>
// // // // // // //           </div>

// // // // // // //           <div className="flex gap-2 items-center">
// // // // // // //             <input
// // // // // // //               type="number"
// // // // // // //               placeholder="Min"
// // // // // // //               value={priceFilter.min}
// // // // // // //               onChange={e => setPriceFilter({ ...priceFilter, min: e.target.value })}
// // // // // // //               className="p-2 border border-gray-400 rounded w-20"
// // // // // // //             />
// // // // // // //             <input
// // // // // // //               type="number"
// // // // // // //               placeholder="Max"
// // // // // // //               value={priceFilter.max}
// // // // // // //               onChange={e => setPriceFilter({ ...priceFilter, max: e.target.value })}
// // // // // // //               className="p-2 border border-gray-400 rounded w-20"
// // // // // // //             />
// // // // // // //             <button
// // // // // // //               onClick={applyPriceFilter}
// // // // // // //               className="px-4 py-2 bg-black text-white rounded hover:bg-gray-900"
// // // // // // //             >
// // // // // // //               Apply
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* Parts grid */}
// // // // // // //         {loadingParts ? (
// // // // // // //           <p>Loading parts…</p>
// // // // // // //         ) : paginatedParts.length === 0 ? (
// // // // // // //           <p className="text-gray-700">No parts found.</p>
// // // // // // //         ) : (
// // // // // // //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// // // // // // //             {paginatedParts.map(p => (
// // // // // // //               <div
// // // // // // //                 key={p._id}
// // // // // // //                 className="bg-white border border-gray-300 rounded flex flex-col hover:shadow-lg transition-shadow"
// // // // // // //               >
// // // // // // //                 <div className="w-full h-40 bg-gray-200 flex justify-center items-center">
// // // // // // //                   <img
// // // // // // //                     src={
// // // // // // //                       p.images?.[0]
// // // // // // //                         ? `http://localhost:6003/uploads/${p.images[0]}`
// // // // // // //                         : "https://via.placeholder.com/300"
// // // // // // //                     }
// // // // // // //                     alt={p.partName}
// // // // // // //                     className="max-w-full max-h-full object-contain"
// // // // // // //                   />
// // // // // // //                 </div>
// // // // // // //                 <div className="p-3 flex-1 flex flex-col justify-between">
// // // // // // //                   <div>
// // // // // // //                     <h4 className="font-bold text-lg">{p.partName}</h4>
// // // // // // //                     <p className="text-gray-700">{p.brand}</p>
// // // // // // //                     <p className="text-red-600 font-semibold">
// // // // // // //                       ₹{p.price} {p.currency}
// // // // // // //                     </p>
// // // // // // //                   </div>
// // // // // // //                   <button
// // // // // // //                     onClick={() => handleAddToCart(p)}
// // // // // // //                     className="mt-2 bg-black text-white py-1 rounded hover:bg-gray-900"
// // // // // // //                   >
// // // // // // //                     Add to Cart
// // // // // // //                   </button>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //             ))}
// // // // // // //           </div>
// // // // // // //         )}

// // // // // // //         {/* Pagination */}
// // // // // // //         {totalPages > 1 && (
// // // // // // //           <div className="flex justify-center gap-4 mt-4">
// // // // // // //             <button
// // // // // // //               disabled={currentPage === 1}
// // // // // // //               onClick={() => setCurrentPage(p => p - 1)}
// // // // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // // // // //             >
// // // // // // //               Prev
// // // // // // //             </button>
// // // // // // //             <span className="text-gray-700">
// // // // // // //               Page {currentPage} of {totalPages}
// // // // // // //             </span>
// // // // // // //             <button
// // // // // // //               disabled={currentPage === totalPages}
// // // // // // //               onClick={() => setCurrentPage(p => p + 1)}
// // // // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // // // // //             >
// // // // // // //               Next
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         )}
// // // // // // //       </main>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // // src/pages/CategoryPage.js
// // // // // // import React, { useEffect, useState } from "react";
// // // // // // import { useNavigate, useLocation } from "react-router-dom";

// // // // // // export default function CategoryPage() {
// // // // // //   const [categories, setCategories] = useState([]);
// // // // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // // // //   const [parts, setParts] = useState([]);
// // // // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // // // //   const [search, setSearch] = useState("");
// // // // // //   const [vin, setVin] = useState("");
// // // // // //   const [loadingParts, setLoadingParts] = useState(false);

// // // // // //   const location = useLocation();
// // // // // //   const navigate = useNavigate();

// // // // // //   const CACHE_KEY = "pickup_parts_cache";

// // // // // //   const [cart, setCart] = useState(() => {
// // // // // //     if (location.state?.cart?.length > 0) return location.state.cart;

// // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // // //     return JSON.parse(localStorage.getItem(key)) || [];
// // // // // //   });

// // // // // //   useEffect(() => {
// // // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // // //     localStorage.setItem(key, JSON.stringify(cart));
// // // // // //   }, [cart]);

// // // // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // // //   const itemsPerPage = 50;

// // // // // //   // Load cached categories & parts
// // // // // //   useEffect(() => {
// // // // // //     const cached = localStorage.getItem(CACHE_KEY);
// // // // // //     if (cached) {
// // // // // //       const parsed = JSON.parse(cached);
// // // // // //       setCategories(parsed.categories || []);
// // // // // //       setParts(parsed.parts || []);
// // // // // //       setFilteredParts(parsed.parts || []);
// // // // // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // // // // //     } else {
// // // // // //       fetchCategoriesAndParts();
// // // // // //     }
// // // // // //   }, []);

// // // // // //   async function fetchCategoriesAndParts() {
// // // // // //     setLoadingParts(true);
// // // // // //     try {
// // // // // //       const catRes = await fetch("http://localhost:6003/api/categories");
// // // // // //       const categoriesData = await catRes.json();

// // // // // //       const partsRes = await fetch("http://localhost:6003/api/parts");
// // // // // //       const partsData = await partsRes.json();

// // // // // //       setCategories(categoriesData);
// // // // // //       setParts(partsData);
// // // // // //       setFilteredParts(partsData);
// // // // // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // // // // //       localStorage.setItem(
// // // // // //         CACHE_KEY,
// // // // // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // // // // //       );
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed loading categories or parts", err);
// // // // // //     } finally {
// // // // // //       setLoadingParts(false);
// // // // // //     }
// // // // // //   }

// // // // // //   async function fetchPartsForCategory(category, searchText = "") {
// // // // // //     setLoadingParts(true);
// // // // // //     try {
// // // // // //       const q = new URLSearchParams();
// // // // // //       q.set("category", category._id);
// // // // // //       if (searchText) q.set("search", searchText);
// // // // // //       const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
// // // // // //       const data = await res.json();
// // // // // //       setParts(Array.isArray(data) ? data : []);
// // // // // //       setFilteredParts(Array.isArray(data) ? data : []);
// // // // // //     } catch (err) {
// // // // // //       console.error("Failed loading parts", err);
// // // // // //       setParts([]);
// // // // // //       setFilteredParts([]);
// // // // // //     } finally {
// // // // // //       setLoadingParts(false);
// // // // // //     }
// // // // // //   }

// // // // // //   const handleVinDecode = async () => {
// // // // // //     if (!vin) return alert("Enter VIN");
// // // // // //     try {
// // // // // //       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // // // // //       const json = await res.json();
// // // // // //       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
// // // // // //       setParts(partsData);
// // // // // //       setFilteredParts(partsData);
// // // // // //     } catch (err) {
// // // // // //       console.error(err);
// // // // // //       setParts([]);
// // // // // //       setFilteredParts([]);
// // // // // //       alert("VIN decode failed");
// // // // // //     }
// // // // // //   };

// // // // // //   function handleAddToCart(part) {
// // // // // //     const existing = cart.find((i) => i._id === part._id);
// // // // // //     const updated = existing
// // // // // //       ? cart.map((i) => (i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i))
// // // // // //       : [...cart, { ...part, quantity: 1 }];
// // // // // //     setCart(updated);
// // // // // //   }

// // // // // //   function handleGoToCheckout() {
// // // // // //     navigate("/checkout", { state: { cart } });
// // // // // //   }

// // // // // //   function applyPriceFilter() {
// // // // // //     const min = parseFloat(priceFilter.min) || 0;
// // // // // //     const max = parseFloat(priceFilter.max) || Infinity;
// // // // // //     const filtered = parts.filter((p) => p.price >= min && p.price <= max);
// // // // // //     setFilteredParts(filtered);
// // // // // //     setCurrentPage(1);
// // // // // //   }

// // // // // //   // Filter by category + search
// // // // // //   useEffect(() => {
// // // // // //     if (!selectedCat) return;
// // // // // //     let data = parts.filter((p) => p.category === selectedCat._id || p.category?._id === selectedCat._id);
// // // // // //     const term = search.toLowerCase().trim();
// // // // // //     if (term) {
// // // // // //       data = data.filter(
// // // // // //         (p) =>
// // // // // //           p.partName?.toLowerCase().includes(term) ||
// // // // // //           p.brand?.toLowerCase().includes(term) ||
// // // // // //           p.partNumber?.toLowerCase().includes(term) ||
// // // // // //           p.oemNumber?.toLowerCase().includes(term) ||
// // // // // //           p.make?.toLowerCase().includes(term) ||
// // // // // //           p.model?.toLowerCase().includes(term)
// // // // // //       );
// // // // // //     }
// // // // // //     setFilteredParts(data);
// // // // // //     setCurrentPage(1);
// // // // // //   }, [selectedCat, search, parts]);

// // // // // //   // Pagination
// // // // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // // // //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// // // // // //   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
// // // // // //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// // // // // //   return (
// // // // // //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// // // // // //       {/* Sidebar */}
// // // // // //       <aside className="w-full md:w-64 bg-gray-100 p-4">
// // // // // //         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
// // // // // //         <ul className="space-y-2">
// // // // // //           {categories.map((cat) => (
// // // // // //             <li
// // // // // //               key={cat._id}
// // // // // //               className={`p-2 rounded cursor-pointer ${
// // // // // //                 selectedCat?._id === cat._id ? "bg-red-100 font-semibold" : "hover:bg-gray-200"
// // // // // //               }`}
// // // // // //               onClick={() => setSelectedCat(cat)}
// // // // // //             >
// // // // // //               {cat.name}
// // // // // //             </li>
// // // // // //           ))}
// // // // // //         </ul>
// // // // // //       </aside>

// // // // // //       {/* Main */}
// // // // // //       <main className="flex-1 p-4">
// // // // // //         {/* Top bar */}
// // // // // //         <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
// // // // // //           <input
// // // // // //             placeholder="Search parts..."
// // // // // //             value={search}
// // // // // //             onChange={(e) => setSearch(e.target.value)}
// // // // // //             className="p-2 border border-gray-400 rounded w-full md:w-1/2"
// // // // // //           />
// // // // // //           <button
// // // // // //             onClick={handleGoToCheckout}
// // // // // //             className="bg-red-600 text-white px-4 py-2 rounded mt-2 md:mt-0 hover:bg-red-700"
// // // // // //           >
// // // // // //             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// // // // // //           </button>
// // // // // //         </div>

// // // // // //         {/* VIN + Price filter */}
// // // // // //         <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-4">
// // // // // //           <div className="flex-1 flex items-center gap-2">
// // // // // //             <input
// // // // // //               placeholder="Enter VIN to decode"
// // // // // //               value={vin}
// // // // // //               onChange={(e) => setVin(e.target.value)}
// // // // // //               className="p-2 border border-gray-400 rounded flex-1"
// // // // // //             />
// // // // // //             <button
// // // // // //               onClick={handleVinDecode}
// // // // // //               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
// // // // // //             >
// // // // // //               Decode VIN
// // // // // //             </button>
// // // // // //           </div>

// // // // // //           <div className="flex-1 min-w-[220px]">
// // // // // //             <h4 className="text-black font-semibold mb-1">Filter by Price</h4>
// // // // // //             <div className="flex gap-2">
// // // // // //               <input
// // // // // //                 type="number"
// // // // // //                 placeholder="Min"
// // // // // //                 value={priceFilter.min}
// // // // // //                 onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
// // // // // //                 className="p-2 border border-gray-400 rounded w-1/2"
// // // // // //               />
// // // // // //               <input
// // // // // //                 type="number"
// // // // // //                 placeholder="Max"
// // // // // //                 value={priceFilter.max}
// // // // // //                 onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
// // // // // //                 className="p-2 border border-gray-400 rounded w-1/2"
// // // // // //               />
// // // // // //               <button
// // // // // //                 onClick={applyPriceFilter}
// // // // // //                 className="bg-black text-white px-3 py-2 rounded hover:bg-gray-900"
// // // // // //               >
// // // // // //                 Apply
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {/* Parts Grid */}
// // // // // //         {loadingParts ? (
// // // // // //           <p className="text-gray-700">Loading parts…</p>
// // // // // //         ) : paginatedParts.length === 0 ? (
// // // // // //           <p className="text-gray-700">No parts found.</p>
// // // // // //         ) : (
// // // // // //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// // // // // //             {paginatedParts.map((p) => (
// // // // // //               <div key={p._id} className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow">
// // // // // //                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
// // // // // //                   <img
// // // // // //                     src={p.images?.[0] ? `http://localhost:6003/uploads/${p.images[0]}` : "https://via.placeholder.com/300"}
// // // // // //                     alt={p.partName}
// // // // // //                     className="max-w-full max-h-full object-contain"
// // // // // //                   />
// // // // // //                 </div>
// // // // // //                 <div className="flex-1 mt-2">
// // // // // //                   <h4 className="font-bold text-lg">{p.partName}</h4>
// // // // // //                   <p className="text-gray-700">{p.brand}</p>
// // // // // //                   <p className="text-red-600 font-semibold">{p.price} {p.currency}</p>
// // // // // //                 </div>
// // // // // //                 <div className="flex gap-2 mt-2">
// // // // // //                   <button
// // // // // //                     onClick={() => navigate(`/part/${p._id}`)}
// // // // // //                     className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
// // // // // //                   >
// // // // // //                     View Details
// // // // // //                   </button>
// // // // // //                   <button
// // // // // //                     onClick={() => handleAddToCart(p)}
// // // // // //                     className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700"
// // // // // //                   >
// // // // // //                     Add to Cart
// // // // // //                   </button>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //         )}

// // // // // //         {/* Pagination */}
// // // // // //         {totalPages > 1 && (
// // // // // //           <div className="flex justify-center gap-4 mt-4 flex-wrap">
// // // // // //             <button
// // // // // //               disabled={currentPage === 1}
// // // // // //               onClick={() => setCurrentPage((p) => p - 1)}
// // // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // // // //             >
// // // // // //               Prev
// // // // // //             </button>
// // // // // //             <span className="text-gray-700 mt-1">Page {currentPage} of {totalPages}</span>
// // // // // //             <button
// // // // // //               disabled={currentPage === totalPages}
// // // // // //               onClick={() => setCurrentPage((p) => p + 1)}
// // // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // // // //             >
// // // // // //               Next
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </main>
// // // // // //     </div>
// // // // // //   );
// // // // // // }


// // // // // // src/pages/CategoryPage.js
// // // // // import React, { useEffect, useState } from "react";
// // // // // import { useNavigate } from "react-router-dom";
// // // // // import { useLocation } from "react-router-dom";

// // // // // export default function CategoryPage() {
// // // // //   const [categories, setCategories] = useState([]);
// // // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // // //   const [parts, setParts] = useState([]);
// // // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // // //   const [search, setSearch] = useState("");
// // // // //   const [vin, setVin] = useState("");
// // // // //   const [loadingParts, setLoadingParts] = useState(false);
// // // // //   const location = useLocation();
// // // // //   const navigate = useNavigate();
// // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // //   const itemsPerPage = 50;
// // // // //   const CACHE_KEY = "pickup_parts_cache";

// // // // //   // Cart handling
// // // // //   const [cart, setCart] = useState(() => {
// // // // //     if (location.state?.cart?.length > 0) return location.state.cart;
// // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // //     return JSON.parse(localStorage.getItem(key)) || [];
// // // // //   });

// // // // //   useEffect(() => {
// // // // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // // // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // // // //     localStorage.setItem(key, JSON.stringify(cart));
// // // // //   }, [cart]);

// // // // //   // Load cached data or fetch
// // // // //   useEffect(() => {
// // // // //     const cached = localStorage.getItem(CACHE_KEY);
// // // // //     if (cached) {
// // // // //       const parsed = JSON.parse(cached);
// // // // //       setCategories(parsed.categories || []);
// // // // //       setParts(parsed.parts || []);
// // // // //       setFilteredParts(parsed.parts || []);
// // // // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // // // //     } else {
// // // // //       fetchCategoriesAndParts();
// // // // //     }
// // // // //   }, []);

// // // // //   async function fetchCategoriesAndParts() {
// // // // //     setLoadingParts(true);
// // // // //     try {
// // // // //       const catRes = await fetch("http://localhost:6003/api/categories");
// // // // //       const categoriesData = await catRes.json();
// // // // //       const partsRes = await fetch("http://localhost:6003/api/parts");
// // // // //       const partsData = await partsRes.json();

// // // // //       setCategories(categoriesData);
// // // // //       setParts(partsData);
// // // // //       setFilteredParts(partsData);
// // // // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // // // //       localStorage.setItem(
// // // // //         CACHE_KEY,
// // // // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // // // //       );
// // // // //     } catch (err) {
// // // // //       console.error("Failed loading categories or parts", err);
// // // // //     } finally {
// // // // //       setLoadingParts(false);
// // // // //     }
// // // // //   }

// // // // //   async function fetchPartsForCategory(category, searchText = "") {
// // // // //     setLoadingParts(true);
// // // // //     try {
// // // // //       const q = new URLSearchParams();
// // // // //       q.set("category", category._id);
// // // // //       if (searchText) q.set("search", searchText);
// // // // //       const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
// // // // //       const data = await res.json();

// // // // //       const safeData = Array.isArray(data) ? data : [];
// // // // //       setParts(safeData);
// // // // //       setFilteredParts(safeData);
// // // // //     } catch (err) {
// // // // //       console.error("Failed loading parts", err);
// // // // //       setParts([]);
// // // // //       setFilteredParts([]);
// // // // //     } finally {
// // // // //       setLoadingParts(false);
// // // // //     }
// // // // //   }

// // // // //   const handleVinDecode = async () => {
// // // // //     if (!vin) return alert("Enter VIN");
// // // // //     try {
// // // // //       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // // // //       const json = await res.json();
// // // // //       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
// // // // //       setParts(partsData);
// // // // //       setFilteredParts(partsData);
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       alert("VIN decode failed");
// // // // //     }
// // // // //   };

// // // // //   const handleAddToCart = (part) => {
// // // // //     const existing = cart.find((i) => i._id === part._id);
// // // // //     const updated = existing
// // // // //       ? cart.map((i) => i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i)
// // // // //       : [...cart, { ...part, quantity: 1 }];
// // // // //     setCart(updated);
// // // // //   };

// // // // //   const handleGoToCheckout = () => {
// // // // //     navigate("/checkout", { state: { cart } });
// // // // //   };

// // // // //   const applyPriceFilter = () => {
// // // // //     const min = parseFloat(priceFilter.min) || 0;
// // // // //     const max = parseFloat(priceFilter.max) || Infinity;
// // // // //     const filtered = parts.filter((p) => Number(p.price) >= min && Number(p.price) <= max);
// // // // //     setFilteredParts(filtered);
// // // // //     setCurrentPage(1);
// // // // //   };

// // // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });

// // // // //   // Filter parts on category or search
// // // // //   useEffect(() => {
// // // // //     if (!selectedCat) return;
// // // // //     let data = parts.filter((p) => p.category === selectedCat._id || p.category?._id === selectedCat._id);
// // // // //     const term = search.toLowerCase().trim();
// // // // //     if (term) {
// // // // //       data = data.filter(
// // // // //         (p) =>
// // // // //           p.partName?.toLowerCase().includes(term) ||
// // // // //           p.brand?.toLowerCase().includes(term) ||
// // // // //           p.partNumber?.toLowerCase().includes(term) ||
// // // // //           p.oemNumber?.toLowerCase().includes(term)
// // // // //       );
// // // // //     }
// // // // //     setFilteredParts(data);
// // // // //     setCurrentPage(1);
// // // // //   }, [selectedCat, search, parts]);

// // // // //   // Pagination
// // // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // // //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// // // // //   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
// // // // //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// // // // //   return (
// // // // //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// // // // //       {/* Sidebar */}
// // // // //       <aside className="w-full md:w-64 bg-gray-100 p-4 md:sticky md:top-0 h-auto md:h-screen overflow-y-auto">
// // // // //         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
// // // // //         <ul className="space-y-2">
// // // // //           {categories.map((cat) => (
// // // // //             <li
// // // // //               key={cat._id}
// // // // //               className={`p-2 rounded cursor-pointer ${
// // // // //                 selectedCat?._id === cat._id ? "bg-red-100 font-semibold" : "hover:bg-gray-200"
// // // // //               }`}
// // // // //               onClick={() => setSelectedCat(cat)}
// // // // //             >
// // // // //               {cat.name}
// // // // //             </li>
// // // // //           ))}
// // // // //         </ul>
// // // // //       </aside>

// // // // //       {/* Main */}
// // // // //       <main className="flex-1 p-4">
// // // // //         {/* Top bar */}
// // // // //         <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
// // // // //           <input
// // // // //             placeholder="Search parts..."
// // // // //             value={search}
// // // // //             onChange={(e) => setSearch(e.target.value)}
// // // // //             className="p-2 border border-gray-400 rounded w-full md:w-1/2"
// // // // //           />
// // // // //           <button
// // // // //             onClick={handleGoToCheckout}
// // // // //             className="bg-red-600 text-white px-4 py-2 rounded mt-2 md:mt-0 hover:bg-red-700"
// // // // //           >
// // // // //             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// // // // //           </button>
// // // // //         </div>

// // // // //         {/* VIN + Price filter */}
// // // // //         <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
// // // // //           <div className="flex items-center gap-2 flex-1">
// // // // //             <input
// // // // //               placeholder="Enter VIN to decode"
// // // // //               value={vin}
// // // // //               onChange={(e) => setVin(e.target.value)}
// // // // //               className="p-2 border border-gray-400 rounded w-full md:w-2/3"
// // // // //             />
// // // // //             <button onClick={handleVinDecode} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
// // // // //               Decode VIN
// // // // //             </button>
// // // // //           </div>

// // // // //           <div className="flex gap-2 flex-1 md:justify-end">
// // // // //             <input
// // // // //               type="number"
// // // // //               placeholder="Min"
// // // // //               value={priceFilter.min}
// // // // //               onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
// // // // //               className="p-2 border border-gray-400 rounded w-24"
// // // // //             />
// // // // //             <input
// // // // //               type="number"
// // // // //               placeholder="Max"
// // // // //               value={priceFilter.max}
// // // // //               onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
// // // // //               className="p-2 border border-gray-400 rounded w-24"
// // // // //             />
// // // // //             <button
// // // // //               onClick={applyPriceFilter}
// // // // //               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
// // // // //             >
// // // // //               Apply
// // // // //             </button>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Parts grid */}
// // // // //         {loadingParts ? (
// // // // //           <p className="text-gray-700">Loading parts…</p>
// // // // //         ) : paginatedParts.length === 0 ? (
// // // // //           <p className="text-gray-700 text-center mt-10">❌ No matching parts found</p>
// // // // //         ) : (
// // // // //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// // // // //             {paginatedParts.map((p) => (
// // // // //               <div key={p._id} className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow">
// // // // //                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
// // // // //                   <img
// // // // //                     src={p.images?.[0] ? `http://localhost:6003/uploads/${p.images[0]}` : "https://via.placeholder.com/300"}
// // // // //                     alt={p.partName}
// // // // //                     className="max-w-full max-h-full object-contain"
// // // // //                   />
// // // // //                 </div>
// // // // //                 <div className="flex-1 mt-2">
// // // // //                   <h4 className="font-bold text-lg">{p.partName}</h4>
// // // // //                   <p className="text-gray-700">{p.brand}</p>
// // // // //                   <p className="text-red-600 font-semibold">₹{p.price} {p.currency}</p>
// // // // //                 </div>
// // // // //                 <div className="flex gap-2 mt-2">
// // // // //                   <button
// // // // //                     onClick={() => navigate(`/part/${p._id}`)}
// // // // //                     className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
// // // // //                   >
// // // // //                     View Details
// // // // //                   </button>
// // // // //                   <button
// // // // //                     onClick={() => handleAddToCart(p)}
// // // // //                     className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700"
// // // // //                   >
// // // // //                     Add to Cart
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Pagination */}
// // // // //         {totalPages > 1 && (
// // // // //           <div className="flex justify-center gap-4 mt-4">
// // // // //             <button
// // // // //               disabled={currentPage === 1}
// // // // //               onClick={() => setCurrentPage((p) => p - 1)}
// // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // // //             >
// // // // //               Prev
// // // // //             </button>
// // // // //             <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
// // // // //             <button
// // // // //               disabled={currentPage === totalPages}
// // // // //               onClick={() => setCurrentPage((p) => p + 1)}
// // // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // // //             >
// // // // //               Next
// // // // //             </button>
// // // // //           </div>
// // // // //         )}
// // // // //       </main>
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // // src/pages/CategoryPage.js
// // // // import React, { useEffect, useState } from "react";
// // // // import { useNavigate } from "react-router-dom";

// // // // export default function CategoryPage() {
// // // //   const [categories, setCategories] = useState([]);
// // // //   const [selectedCat, setSelectedCat] = useState(null);
// // // //   const [parts, setParts] = useState([]);
// // // //   const [filteredParts, setFilteredParts] = useState([]);
// // // //   const [search, setSearch] = useState("");
// // // //   const [vin, setVin] = useState("");
// // // //   const [loadingParts, setLoadingParts] = useState(false);
// // // //   const [cart, setCart] = useState(() => {
// // // //     const saved = localStorage.getItem("cart");
// // // //     return saved ? JSON.parse(saved) : [];
// // // //   });
// // // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // // //   const [currentPage, setCurrentPage] = useState(1);
// // // //   const [sidebarOpen, setSidebarOpen] = useState(false);

// // // //   const itemsPerPage = 50;
// // // //   const navigate = useNavigate();
// // // //   const CACHE_KEY = "pickup_parts_cache";

// // // //   // Load cached data or fetch
// // // //   useEffect(() => {
// // // //     const cached = localStorage.getItem(CACHE_KEY);
// // // //     if (cached) {
// // // //       const parsed = JSON.parse(cached);
// // // //       setCategories(parsed.categories || []);
// // // //       setParts(parsed.parts || []);
// // // //       setFilteredParts(parsed.parts || []);
// // // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // // //     } else fetchCategoriesAndParts();
// // // //   }, []);

// // // //   async function fetchCategoriesAndParts() {
// // // //     setLoadingParts(true);
// // // //     try {
// // // //       const catRes = await fetch("http://localhost:6003/api/pickup/categories");
// // // //       const categoriesData = await catRes.json();
// // // //       const partsRes = await fetch("http://localhost:6003/api/pickup/parts");
// // // //       const partsData = await partsRes.json();

// // // //       setCategories(categoriesData);
// // // //       setParts(partsData);
// // // //       setFilteredParts(partsData);
// // // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // // //       localStorage.setItem(
// // // //         CACHE_KEY,
// // // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // // //       );
// // // //     } catch (err) {
// // // //       console.error("Failed loading pickup data", err);
// // // //     } finally {
// // // //       setLoadingParts(false);
// // // //     }
// // // //   }

// // // //   // Filter parts on category or search
// // // //   useEffect(() => {
// // // //     if (!selectedCat) return;
// // // //     let data = parts.filter(
// // // //       (p) => p.category === selectedCat._id || p.category?._id === selectedCat._id
// // // //     );
// // // //     const term = search.toLowerCase().trim();
// // // //     if (term) {
// // // //       data = data.filter(
// // // //         (p) =>
// // // //           p.partName?.toLowerCase().includes(term) ||
// // // //           p.brand?.toLowerCase().includes(term) ||
// // // //           p.partNumber?.toLowerCase().includes(term) ||
// // // //           p.oemNumber?.toLowerCase().includes(term) ||
// // // //           p.make?.toLowerCase().includes(term) ||
// // // //           p.model?.toLowerCase().includes(term)
// // // //       );
// // // //     }
// // // //     setFilteredParts(data);
// // // //     setCurrentPage(1);
// // // //   }, [selectedCat, search, parts]);

// // // //   const handleAddToCart = (part) => {
// // // //     const existing = cart.find((i) => i._id === part._id);
// // // //     const updated = existing
// // // //       ? cart.map((i) => (i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i))
// // // //       : [...cart, { ...part, quantity: 1 }];
// // // //     setCart(updated);
// // // //   };

// // // //   const handleGoToCheckout = () => navigate("/checkout", { state: { cart } });

// // // //   const handleVinDecode = async () => {
// // // //     if (!vin) return alert("Enter VIN");
// // // //     try {
// // // //       const res = await fetch(`http://localhost:6003/api/decode-vin/${vin}`);
// // // //       const json = await res.json();
// // // //       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
// // // //       setParts(partsData);
// // // //       setFilteredParts(partsData);
// // // //     } catch (err) {
// // // //       console.error(err);
// // // //       alert("VIN decode failed");
// // // //     }
// // // //   };

// // // //   const applyPriceFilter = () => {
// // // //     const min = parseFloat(priceFilter.min) || 0;
// // // //     const max = parseFloat(priceFilter.max) || Infinity;
// // // //     const filtered = parts.filter((p) => Number(p.price) >= min && Number(p.price) <= max);
// // // //     setFilteredParts(filtered);
// // // //     setCurrentPage(1);
// // // //   };

// // // //   // Pagination
// // // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // // //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// // // //   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
// // // //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// // // //   return (
// // // //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// // // //       {/* Mobile toggle */}
// // // //       <div className="md:hidden p-2 flex justify-between items-center bg-red-600 text-white">
// // // //         <h3 className="font-bold">Categories</h3>
// // // //         <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-xl font-bold">
// // // //           {sidebarOpen ? "✖" : "☰"}
// // // //         </button>
// // // //       </div>

// // // //       {/* Sidebar */}
// // // //       <aside
// // // //         className={`bg-gray-100 p-4 md:sticky md:top-0 h-auto md:h-screen overflow-y-auto
// // // //         transition-transform duration-300 fixed md:relative z-20 w-64 ${
// // // //           sidebarOpen ? "translate-x-0" : "-translate-x-full"
// // // //         } md:translate-x-0`}
// // // //       >
// // // //         <h3 className="text-red-600 font-bold text-xl mb-4 hidden md:block">Categories</h3>
// // // //         <ul className="space-y-2">
// // // //           {categories.map((cat) => (
// // // //             <li
// // // //               key={cat._id}
// // // //               className={`p-2 rounded cursor-pointer ${
// // // //                 selectedCat?._id === cat._id
// // // //                   ? "bg-red-100 font-semibold"
// // // //                   : "hover:bg-gray-200"
// // // //               }`}
// // // //               onClick={() => {
// // // //                 setSelectedCat(cat);
// // // //                 setSidebarOpen(false);
// // // //               }}
// // // //             >
// // // //               {cat.name}
// // // //             </li>
// // // //           ))}
// // // //         </ul>
// // // //       </aside>

// // // //       {/* Main content */}
// // // //       <main className="flex-1 p-4">
// // // //         {/* Search + checkout */}
// // // //         <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
// // // //           <input
// // // //             placeholder="Search parts..."
// // // //             value={search}
// // // //             onChange={(e) => setSearch(e.target.value)}
// // // //             className="p-2 border border-gray-400 rounded w-full md:w-1/2"
// // // //           />
// // // //           <button
// // // //             onClick={handleGoToCheckout}
// // // //             className="bg-red-600 text-white px-4 py-2 rounded mt-2 md:mt-0 hover:bg-red-700"
// // // //           >
// // // //             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// // // //           </button>
// // // //         </div>

// // // //         {/* VIN + price filter */}
// // // //         <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
// // // //           <div className="flex items-center gap-2 flex-1">
// // // //             <input
// // // //               placeholder="Enter VIN to decode"
// // // //               value={vin}
// // // //               onChange={(e) => setVin(e.target.value)}
// // // //               className="p-2 border border-gray-400 rounded w-full md:w-2/3"
// // // //             />
// // // //             <button
// // // //               onClick={handleVinDecode}
// // // //               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
// // // //             >
// // // //               Decode VIN
// // // //             </button>
// // // //           </div>
// // // //           <div className="flex gap-2 flex-1 md:justify-end">
// // // //             <input
// // // //               type="number"
// // // //               placeholder="Min"
// // // //               value={priceFilter.min}
// // // //               onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
// // // //               className="p-2 border border-gray-400 rounded w-24"
// // // //             />
// // // //             <input
// // // //               type="number"
// // // //               placeholder="Max"
// // // //               value={priceFilter.max}
// // // //               onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
// // // //               className="p-2 border border-gray-400 rounded w-24"
// // // //             />
// // // //             <button
// // // //               onClick={applyPriceFilter}
// // // //               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
// // // //             >
// // // //               Apply
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {/* Parts grid */}
// // // //         {loadingParts ? (
// // // //           <p className="text-gray-700">Loading parts…</p>
// // // //         ) : paginatedParts.length === 0 ? (
// // // //           <p className="text-gray-700 text-center mt-10">❌ No matching parts found</p>
// // // //         ) : (
// // // //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// // // //             {paginatedParts.map((p) => (
// // // //               <div
// // // //                 key={p._id}
// // // //                 className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow"
// // // //               >
// // // //                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
// // // //                   <img
// // // //                     src={
// // // //                       p.images?.[0]
// // // //                         ? `http://localhost:6003/uploads/${p.images[0]}`
// // // //                         : "https://via.placeholder.com/300"
// // // //                     }
// // // //                     alt={p.partName}
// // // //                     className="max-w-full max-h-full object-contain"
// // // //                   />
// // // //                 </div>
// // // //                 <div className="flex-1 mt-2">
// // // //                   <h4 className="font-bold text-lg">{p.partName}</h4>
// // // //                   <p className="text-gray-700">{p.brand}</p>
// // // //                   <p className="text-red-600 font-semibold">₹{p.price} {p.currency}</p>
// // // //                 </div>
// // // //                 <div className="flex gap-2 mt-2">
// // // //                   <button
// // // //                     onClick={() => navigate(`/parts/${p._id}`)}
// // // //                     className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
// // // //                   >
// // // //                     View Details
// // // //                   </button>
// // // //                   <button
// // // //                     onClick={() => handleAddToCart(p)}
// // // //                     className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700"
// // // //                   >
// // // //                     Add to Cart
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         )}

// // // //         {/* Pagination */}
// // // //         {totalPages > 1 && (
// // // //           <div className="flex justify-center gap-4 mt-4">
// // // //             <button
// // // //               disabled={currentPage === 1}
// // // //               onClick={() => setCurrentPage((p) => p - 1)}
// // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // //             >
// // // //               Prev
// // // //             </button>
// // // //             <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
// // // //             <button
// // // //               disabled={currentPage === totalPages}
// // // //               onClick={() => setCurrentPage((p) => p + 1)}
// // // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // // //             >
// // // //               Next
// // // //             </button>
// // // //           </div>
// // // //         )}
// // // //       </main>
// // // //     </div>
// // // //   );
// // // // }

// // // // src/pages/CategoryPage.js
// // // import React, { useEffect, useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import { useLocation } from "react-router-dom";

// // // export default function CategoryPage() {
// // //   const [categories, setCategories] = useState([]);
// // //   const [selectedCat, setSelectedCat] = useState(null);
// // //   const [parts, setParts] = useState([]);
// // //   const [filteredParts, setFilteredParts] = useState([]);
// // //   const [search, setSearch] = useState("");
// // //   const [vin, setVin] = useState("");
// // //   const [loadingParts, setLoadingParts] = useState(false);
// // //   const location = useLocation();
// // //   const navigate = useNavigate();
// // //   const [currentPage, setCurrentPage] = useState(1);
// // //   const itemsPerPage = 50;

// // //   const CACHE_KEY = "category_parts_cache";

// // //   // Cart
// // //   const [cart, setCart] = useState(() => {
// // //     if (location.state?.cart?.length > 0) return location.state.cart;
// // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // //     return JSON.parse(localStorage.getItem(key)) || [];
// // //   });

// // //   useEffect(() => {
// // //     const user = JSON.parse(localStorage.getItem("currentUser"));
// // //     const key = user ? `cart_${user.email}` : "cart_guest";
// // //     localStorage.setItem(key, JSON.stringify(cart));
// // //   }, [cart]);

// // //   // Load cached data or fetch
// // //   useEffect(() => {
// // //     const cached = localStorage.getItem(CACHE_KEY);
// // //     if (cached) {
// // //       const parsed = JSON.parse(cached);
// // //       setCategories(parsed.categories || []);
// // //       setParts(parsed.parts || []);
// // //       setFilteredParts(parsed.parts || []);
// // //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// // //     } else {
// // //       fetchCategoriesAndParts();
// // //     }
// // //   }, []);

// // //   async function fetchCategoriesAndParts() {
// // //     setLoadingParts(true);
// // //     try {
// // //       const catRes = await fetch("http://localhost:6003/api/categories");
// // //       const categoriesData = await catRes.json();
// // //       const partsRes = await fetch("http://localhost:6003/api/parts");
// // //       const partsData = await partsRes.json();

// // //       setCategories(categoriesData);
// // //       setParts(partsData);
// // //       setFilteredParts(partsData);
// // //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// // //       localStorage.setItem(
// // //         CACHE_KEY,
// // //         JSON.stringify({ categories: categoriesData, parts: partsData })
// // //       );
// // //     } catch (err) {
// // //       console.error("Failed loading categories or parts", err);
// // //     } finally {
// // //       setLoadingParts(false);
// // //     }
// // //   }

// // //   async function fetchPartsForCategory(category, searchText = "") {
// // //     setLoadingParts(true);
// // //     try {
// // //       const q = new URLSearchParams();
// // //       q.set("category", category._id);
// // //       if (searchText) q.set("search", searchText);
// // //       const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
// // //       const data = await res.json();

// // //       const safeData = Array.isArray(data) ? data : [];
// // //       setParts(safeData);
// // //       setFilteredParts(safeData);
// // //     } catch (err) {
// // //       console.error("Failed loading parts", err);
// // //       setParts([]);
// // //       setFilteredParts([]);
// // //     } finally {
// // //       setLoadingParts(false);
// // //     }
// // //   }

// // //   const handleVinDecode = async () => {
// // //     if (!vin) return alert("Enter VIN");
// // //     try {
// // //       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// // //       const json = await res.json();
// // //       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
// // //       setParts(partsData);
// // //       setFilteredParts(partsData);
// // //     } catch (err) {
// // //       console.error(err);
// // //       alert("VIN decode failed");
// // //     }
// // //   };

// // //   const handleAddToCart = (part) => {
// // //     const existing = cart.find((i) => i._id === part._id);
// // //     const updated = existing
// // //       ? cart.map((i) => i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i)
// // //       : [...cart, { ...part, quantity: 1 }];
// // //     setCart(updated);
// // //   };

// // //   const handleGoToCheckout = () => {
// // //     navigate("/checkout", { state: { cart } });
// // //   };

// // //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// // //   const applyPriceFilter = () => {
// // //     const min = parseFloat(priceFilter.min) || 0;
// // //     const max = parseFloat(priceFilter.max) || Infinity;
// // //     const filtered = parts.filter((p) => Number(p.price) >= min && Number(p.price) <= max);
// // //     setFilteredParts(filtered);
// // //     setCurrentPage(1);
// // //   };

// // //   // Filter on category or search
// // //   useEffect(() => {
// // //     if (!selectedCat) return;
// // //     let data = parts.filter((p) => p.category === selectedCat._id || p.category?._id === selectedCat._id);
// // //     const term = search.toLowerCase().trim();
// // //     if (term) {
// // //       data = data.filter(
// // //         (p) =>
// // //           p.partName?.toLowerCase().includes(term) ||
// // //           p.brand?.toLowerCase().includes(term) ||
// // //           p.partNumber?.toLowerCase().includes(term) ||
// // //           p.oemNumber?.toLowerCase().includes(term)
// // //       );
// // //     }
// // //     setFilteredParts(data);
// // //     setCurrentPage(1);
// // //   }, [selectedCat, search, parts]);

// // //   // Pagination
// // //   const startIndex = (currentPage - 1) * itemsPerPage;
// // //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// // //   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
// // //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// // //   return (
// // //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// // //       {/* Sidebar */}
// // //       <aside className="w-full md:w-64 bg-gray-100 p-4 md:sticky md:top-0 h-auto md:h-screen overflow-y-auto">
// // //         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
// // //         <ul className="space-y-2">
// // //           {categories.map((cat) => (
// // //             <li
// // //               key={cat._id}
// // //               className={`p-2 rounded cursor-pointer ${
// // //                 selectedCat?._id === cat._id ? "bg-red-100 font-semibold" : "hover:bg-gray-200"
// // //               }`}
// // //               onClick={() => setSelectedCat(cat)}
// // //             >
// // //               {cat.name}
// // //             </li>
// // //           ))}
// // //         </ul>
// // //       </aside>

// // //       {/* Main */}
// // //       <main className="flex-1 p-4">
// // //         {/* Top bar */}
// // //         <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
// // //           <input
// // //             placeholder="Search parts..."
// // //             value={search}
// // //             onChange={(e) => setSearch(e.target.value)}
// // //             className="p-2 border border-gray-400 rounded w-full md:w-1/2"
// // //           />
// // //           <button
// // //             onClick={handleGoToCheckout}
// // //             className="bg-red-600 text-white px-4 py-2 rounded mt-2 md:mt-0 hover:bg-red-700"
// // //           >
// // //             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// // //           </button>
// // //         </div>

// // //         {/* VIN + Price filter */}
// // //         <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
// // //           <div className="flex items-center gap-2 flex-1">
// // //             <input
// // //               placeholder="Enter VIN to decode"
// // //               value={vin}
// // //               onChange={(e) => setVin(e.target.value)}
// // //               className="p-2 border border-gray-400 rounded w-full md:w-2/3"
// // //             />
// // //             <button onClick={handleVinDecode} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
// // //               Decode VIN
// // //             </button>
// // //           </div>

// // //           <div className="flex gap-2 flex-1 md:justify-end">
// // //             <input
// // //               type="number"
// // //               placeholder="Min"
// // //               value={priceFilter.min}
// // //               onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
// // //               className="p-2 border border-gray-400 rounded w-24"
// // //             />
// // //             <input
// // //               type="number"
// // //               placeholder="Max"
// // //               value={priceFilter.max}
// // //               onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
// // //               className="p-2 border border-gray-400 rounded w-24"
// // //             />
// // //             <button
// // //               onClick={applyPriceFilter}
// // //               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
// // //             >
// // //               Apply
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Parts grid */}
// // //         {loadingParts ? (
// // //           <p className="text-gray-700">Loading parts…</p>
// // //         ) : paginatedParts.length === 0 ? (
// // //           <p className="text-gray-700 text-center mt-10">❌ No matching parts found</p>
// // //         ) : (
// // //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// // //             {paginatedParts.map((p) => (
// // //               <div key={p._id} className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow">
// // //                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
// // //                   <img
// // //                     src={p.images?.[0] ? `http://localhost:6003/uploads/${p.images[0]}` : "https://via.placeholder.com/300"}
// // //                     alt={p.partName}
// // //                     className="max-w-full max-h-full object-contain"
// // //                   />
// // //                 </div>
// // //                 <div className="flex-1 mt-2">
// // //                   <h4 className="font-bold text-lg">{p.partName}</h4>
// // //                   <p className="text-gray-700">{p.brand}</p>
// // //                   <p className="text-red-600 font-semibold">₹{p.price} {p.currency}</p>
// // //                 </div>
// // //                 <div className="flex gap-2 mt-2">
// // //                   <button
// // //                     onClick={() => navigate(`/parts/${p._id}`)}
// // //                     className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
// // //                   >
// // //                     View Details
// // //                   </button>
// // //                   <button
// // //                     onClick={() => handleAddToCart(p)}
// // //                     className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700"
// // //                   >
// // //                     Add to Cart
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}

// // //         {/* Pagination */}
// // //         {totalPages > 1 && (
// // //           <div className="flex justify-center gap-4 mt-4">
// // //             <button
// // //               disabled={currentPage === 1}
// // //               onClick={() => setCurrentPage((p) => p - 1)}
// // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // //             >
// // //               Prev
// // //             </button>
// // //             <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
// // //             <button
// // //               disabled={currentPage === totalPages}
// // //               onClick={() => setCurrentPage((p) => p + 1)}
// // //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// // //             >
// // //               Next
// // //             </button>
// // //           </div>
// // //         )}
// // //       </main>
// // //     </div>
// // //   );
// // // }


// // // src/pages/CategoryPage.js
// // import React, { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import { useLocation } from "react-router-dom";

// // export default function CategoryPage() {
// //   const [categories, setCategories] = useState([]);
// //   const [selectedCat, setSelectedCat] = useState(null);
// //   const [parts, setParts] = useState([]);
// //   const [filteredParts, setFilteredParts] = useState([]);
// //   const [search, setSearch] = useState("");
// //   const [vin, setVin] = useState("");
// //   const [loadingParts, setLoadingParts] = useState(false);
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const itemsPerPage = 50;
// //   const CACHE_KEY = "category_parts_cache";

// //   // Sidebar toggle for mobile
// //   const [sidebarOpen, setSidebarOpen] = useState(false);

// //   // Cart
// //   const [cart, setCart] = useState(() => {
// //     if (location.state?.cart?.length > 0) return location.state.cart;
// //     const user = JSON.parse(localStorage.getItem("currentUser"));
// //     const key = user ? `cart_${user.email}` : "cart_guest";
// //     return JSON.parse(localStorage.getItem(key)) || [];
// //   });

// //   useEffect(() => {
// //     const user = JSON.parse(localStorage.getItem("currentUser"));
// //     const key = user ? `cart_${user.email}` : "cart_guest";
// //     localStorage.setItem(key, JSON.stringify(cart));
// //   }, [cart]);

// //   // Load cached data or fetch
// //   useEffect(() => {
// //     const cached = localStorage.getItem(CACHE_KEY);
// //     if (cached) {
// //       const parsed = JSON.parse(cached);
// //       setCategories(parsed.categories || []);
// //       setParts(parsed.parts || []);
// //       setFilteredParts(parsed.parts || []);
// //       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
// //     } else {
// //       fetchCategoriesAndParts();
// //     }
// //   }, []);

// //   async function fetchCategoriesAndParts() {
// //     setLoadingParts(true);
// //     try {
// //       const catRes = await fetch("http://localhost:6003/api/categories");
// //       const categoriesData = await catRes.json();
// //       const partsRes = await fetch("http://localhost:6003/api/parts");
// //       const partsData = await partsRes.json();

// //       setCategories(categoriesData);
// //       setParts(partsData);
// //       setFilteredParts(partsData);
// //       if (categoriesData.length) setSelectedCat(categoriesData[0]);

// //       localStorage.setItem(
// //         CACHE_KEY,
// //         JSON.stringify({ categories: categoriesData, parts: partsData })
// //       );
// //     } catch (err) {
// //       console.error("Failed loading categories or parts", err);
// //     } finally {
// //       setLoadingParts(false);
// //     }
// //   }

// //   async function fetchPartsForCategory(category, searchText = "") {
// //     setLoadingParts(true);
// //     try {
// //       const q = new URLSearchParams();
// //       q.set("category", category._id);
// //       if (searchText) q.set("search", searchText);
// //       const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
// //       const data = await res.json();
// //       const safeData = Array.isArray(data) ? data : [];
// //       setParts(safeData);
// //       setFilteredParts(safeData);
// //     } catch (err) {
// //       console.error("Failed loading parts", err);
// //       setParts([]);
// //       setFilteredParts([]);
// //     } finally {
// //       setLoadingParts(false);
// //     }
// //   }

// //   const handleVinDecode = async () => {
// //     if (!vin) return alert("Enter VIN");
// //     try {
// //       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
// //       const json = await res.json();
// //       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
// //       setParts(partsData);
// //       setFilteredParts(partsData);
// //     } catch (err) {
// //       console.error(err);
// //       alert("VIN decode failed");
// //     }
// //   };

// //   const handleAddToCart = (part) => {
// //     const existing = cart.find((i) => i._id === part._id);
// //     const updated = existing
// //       ? cart.map((i) => i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i)
// //       : [...cart, { ...part, quantity: 1 }];
// //     setCart(updated);
// //   };

// //   const handleGoToCheckout = () => {
// //     navigate("/checkout", { state: { cart } });
// //   };

// //   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
// //   const applyPriceFilter = () => {
// //     const min = parseFloat(priceFilter.min) || 0;
// //     const max = parseFloat(priceFilter.max) || Infinity;
// //     const filtered = parts.filter((p) => Number(p.price) >= min && Number(p.price) <= max);
// //     setFilteredParts(filtered);
// //     setCurrentPage(1);
// //   };

// //   // Filter on category or search
// //   useEffect(() => {
// //     if (!selectedCat) return;
// //     let data = parts.filter((p) => p.category === selectedCat._id || p.category?._id === selectedCat._id);
// //     const term = search.toLowerCase().trim();
// //     if (term) {
// //       data = data.filter(
// //         (p) =>
// //           p.partName?.toLowerCase().includes(term) ||
// //           p.brand?.toLowerCase().includes(term) ||
// //           p.partNumber?.toLowerCase().includes(term) ||
// //           p.oemNumber?.toLowerCase().includes(term)
// //       );
// //     }
// //     setFilteredParts(data);
// //     setCurrentPage(1);
// //   }, [selectedCat, search, parts]);

// //   // Pagination
// //   const startIndex = (currentPage - 1) * itemsPerPage;
// //   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
// //   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
// //   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

// //   return (
// //     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
// //       {/* Mobile toggle button */}
// //       <div className="md:hidden flex justify-between p-2 bg-gray-100 border-b">
// //         <button
// //           onClick={() => setSidebarOpen(!sidebarOpen)}
// //           className="text-red-600 font-bold px-2 py-1 border rounded"
// //         >
// //           {sidebarOpen ? "Close Categories" : "Show Categories"}
// //         </button>
// //         <button
// //           onClick={handleGoToCheckout}
// //           className="bg-red-600 text-white px-4 py-1 rounded"
// //         >
// //           Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// //         </button>
// //       </div>

// //       {/* Sidebar */}
// //       <aside
// //         className={`bg-gray-100 p-4 md:sticky md:top-0 h-auto md:h-screen overflow-y-auto ${
// //           sidebarOpen ? "block w-full" : "hidden md:block md:w-64"
// //         }`}
// //       >
// //         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
// //         <ul className="space-y-2">
// //           {categories.map((cat) => (
// //             <li
// //               key={cat._id}
// //               className={`p-2 rounded cursor-pointer ${
// //                 selectedCat?._id === cat._id ? "bg-red-100 font-semibold" : "hover:bg-gray-200"
// //               }`}
// //               onClick={() => setSelectedCat(cat)}
// //             >
// //               {cat.name}
// //             </li>
// //           ))}
// //         </ul>
// //       </aside>

// //       {/* Main */}
// //       <main className="flex-1 p-4">
// //         {/* Top bar search only for larger screens */}
// //         <div className="hidden md:flex md:justify-between mb-4 gap-2">
// //           <input
// //             placeholder="Search parts..."
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             className="p-2 border border-gray-400 rounded w-1/2"
// //           />
// //           <button
// //             onClick={handleGoToCheckout}
// //             className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
// //           >
// //             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
// //           </button>
// //         </div>

// //         {/* VIN + Price filter */}
// //         <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
// //           <div className="flex items-center gap-2 flex-1">
// //             <input
// //               placeholder="Enter VIN to decode"
// //               value={vin}
// //               onChange={(e) => setVin(e.target.value)}
// //               className="p-2 border border-gray-400 rounded w-full md:w-2/3"
// //             />
// //             <button onClick={handleVinDecode} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
// //               Decode VIN
// //             </button>
// //           </div>

// //           <div className="flex gap-2 flex-1 md:justify-end">
// //             <input
// //               type="number"
// //               placeholder="Min"
// //               value={priceFilter.min}
// //               onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
// //               className="p-2 border border-gray-400 rounded w-24"
// //             />
// //             <input
// //               type="number"
// //               placeholder="Max"
// //               value={priceFilter.max}
// //               onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
// //               className="p-2 border border-gray-400 rounded w-24"
// //             />
// //             <button
// //               onClick={applyPriceFilter}
// //               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
// //             >
// //               Apply
// //             </button>
// //           </div>
// //         </div>

// //         {/* Parts grid */}
// //         {loadingParts ? (
// //           <p className="text-gray-700">Loading parts…</p>
// //         ) : paginatedParts.length === 0 ? (
// //           <p className="text-gray-700 text-center mt-10">❌ No matching parts found</p>
// //         ) : (
// //           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
// //             {paginatedParts.map((p) => (
// //               <div key={p._id} className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow">
// //                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
// //                   <img
// //                     src={p.images?.[0] ? `http://localhost:6003/uploads/${p.images[0]}` : "https://via.placeholder.com/300"}
// //                     alt={p.partName}
// //                     className="max-w-full max-h-full object-contain"
// //                   />
// //                 </div>
// //                 <div className="flex-1 mt-2">
// //                   <h4 className="font-bold text-lg">{p.partName}</h4>
// //                   <p className="text-gray-700">{p.brand}</p>
// //                   <p className="text-red-600 font-semibold">₹{p.price} {p.currency}</p>
// //                 </div>
// //                 <div className="flex gap-2 mt-2">
// //                   <button
// //                     onClick={() => navigate(`/parts/${p._id}`)}
// //                     className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
// //                   >
// //                     View Details
// //                   </button>
// //                   <button
// //                     onClick={() => handleAddToCart(p)}
// //                     className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700"
// //                   >
// //                     Add to Cart
// //                   </button>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         )}

// //         {/* Pagination */}
// //         {totalPages > 1 && (
// //           <div className="flex justify-center gap-4 mt-4">
// //             <button
// //               disabled={currentPage === 1}
// //               onClick={() => setCurrentPage((p) => p - 1)}
// //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// //             >
// //               Prev
// //             </button>
// //             <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
// //             <button
// //               disabled={currentPage === totalPages}
// //               onClick={() => setCurrentPage((p) => p + 1)}
// //               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
// //             >
// //               Next
// //             </button>
// //           </div>
// //         )}
// //       </main>
// //     </div>
// //   );
// // }


// // src/pages/CategoryPage.js
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useLocation } from "react-router-dom";

// export default function CategoryPage() {
//   const [categories, setCategories] = useState([]);
//   const [selectedCat, setSelectedCat] = useState(null);
//   const [parts, setParts] = useState([]);
//   const [filteredParts, setFilteredParts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [vin, setVin] = useState("");
//   const [loadingParts, setLoadingParts] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 50;
//   const CACHE_KEY = "category_parts_cache";

//   // Sidebar toggle for mobile
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // Cart
//   const [cart, setCart] = useState(() => {
//     if (location.state?.cart?.length > 0) return location.state.cart;
//     const user = JSON.parse(localStorage.getItem("currentUser"));
//     const key = user ? `cart_${user.email}` : "cart_guest";
//     return JSON.parse(localStorage.getItem(key)) || [];
//   });

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("currentUser"));
//     const key = user ? `cart_${user.email}` : "cart_guest";
//     localStorage.setItem(key, JSON.stringify(cart));
//   }, [cart]);

//   // Load cached data or fetch
//   useEffect(() => {
//     const cached = localStorage.getItem(CACHE_KEY);
//     if (cached) {
//       const parsed = JSON.parse(cached);
//       setCategories(parsed.categories || []);
//       setParts(parsed.parts || []);
//       setFilteredParts(parsed.parts || []);
//       if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
//     } else {
//       fetchCategoriesAndParts();
//     }
//   }, []);

//   async function fetchCategoriesAndParts() {
//     setLoadingParts(true);
//     try {
//       const catRes = await fetch("http://localhost:6003/api/categories");
//       const categoriesData = await catRes.json();
//       const partsRes = await fetch("http://localhost:6003/api/parts");
//       const partsData = await partsRes.json();

//       setCategories(categoriesData);
//       setParts(partsData);
//       setFilteredParts(partsData);
//       if (categoriesData.length) setSelectedCat(categoriesData[0]);

//       localStorage.setItem(
//         CACHE_KEY,
//         JSON.stringify({ categories: categoriesData, parts: partsData })
//       );
//     } catch (err) {
//       console.error("Failed loading categories or parts", err);
//     } finally {
//       setLoadingParts(false);
//     }
//   }

//   async function fetchPartsForCategory(category, searchText = "") {
//     setLoadingParts(true);
//     try {
//       const q = new URLSearchParams();
//       q.set("category", category._id);
//       if (searchText) q.set("search", searchText);
//       const res = await fetch(`http://localhost:6003/api/parts?${q.toString()}`);
//       const data = await res.json();

//       const safeData = Array.isArray(data) ? data : [];
//       setParts(safeData);
//       setFilteredParts(safeData);
//     } catch (err) {
//       console.error("Failed loading parts", err);
//       setParts([]);
//       setFilteredParts([]);
//     } finally {
//       setLoadingParts(false);
//     }
//   }

//   const handleVinDecode = async () => {
//     if (!vin) return alert("Enter VIN");
//     try {
//       const res = await fetch(`http://localhost:6003/decode-vin/${vin}`);
//       const json = await res.json();
//       const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
//       setParts(partsData);
//       setFilteredParts(partsData);
//     } catch (err) {
//       console.error(err);
//       alert("VIN decode failed");
//     }
//   };

//   const handleAddToCart = (part) => {
//     const existing = cart.find((i) => i._id === part._id);
//     const updated = existing
//       ? cart.map((i) => i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i)
//       : [...cart, { ...part, quantity: 1 }];
//     setCart(updated);
//   };

//   const handleGoToCheckout = () => {
//     navigate("/checkout", { state: { cart } });
//   };

//   const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
//   const applyPriceFilter = () => {
//     const min = parseFloat(priceFilter.min) || 0;
//     const max = parseFloat(priceFilter.max) || Infinity;
//     const filtered = parts.filter((p) => Number(p.price) >= min && Number(p.price) <= max);
//     setFilteredParts(filtered);
//     setCurrentPage(1);
//   };

//   // Filter on category or search
//   useEffect(() => {
//     if (!selectedCat) return;
//     let data = parts.filter((p) => p.category === selectedCat._id || p.category?._id === selectedCat._id);
//     const term = search.toLowerCase().trim();
//     if (term) {
//       data = data.filter(
//         (p) =>
//           p.partName?.toLowerCase().includes(term) ||
//           p.brand?.toLowerCase().includes(term) ||
//           p.partNumber?.toLowerCase().includes(term) ||
//           p.oemNumber?.toLowerCase().includes(term)
//       );
//     }
//     setFilteredParts(data);
//     setCurrentPage(1);
//   }, [selectedCat, search, parts]);

//   // Pagination
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
//   const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
//   const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
//       {/* Mobile top bar with hamburger */}
//       <div className="md:hidden flex justify-between items-center p-2 bg-gray-100 border-b">
//         <button
//           onClick={() => setSidebarOpen(!sidebarOpen)}
//           className="text-white font-bold text-xl"
//         >
//           {sidebarOpen ? "✖" : "☰"}
//         </button>
//         <button
//           onClick={handleGoToCheckout}
//           className="bg-red-600 text-white px-4 py-1 rounded"
//         >
//           Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
//         </button>
//       </div>

//       {/* Sidebar */}
//       <aside
//         className={`bg-gray-100 p-4 md:sticky md:top-0 h-auto md:h-screen overflow-y-auto fixed md:relative top-0 left-0 z-50 transition-transform transform ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } w-64 md:w-64`}
//       >
//         <h3 className="text-red-600 font-bold text-xl mb-4">Categories</h3>
//         <ul className="space-y-2">
//           {categories.map((cat) => (
//             <li
//               key={cat._id}
//               className={`p-2 rounded cursor-pointer ${
//                 selectedCat?._id === cat._id ? "bg-red-100 font-semibold" : "hover:bg-gray-200"
//               }`}
//               onClick={() => {
//                 setSelectedCat(cat);
//                 setSidebarOpen(false); // auto close on mobile
//               }}
//             >
//               {cat.name}
//             </li>
//           ))}
//         </ul>
//       </aside>

//       {/* Overlay for mobile when sidebar is open */}
//       {sidebarOpen && (
//         <div
//           onClick={() => setSidebarOpen(false)}
//           className="fixed inset-0 bg-black opacity-25 z-40 md:hidden"
//         ></div>
//       )}

//       {/* Main */}
//       <main className="flex-1 p-4 ml-0 md:ml-0">
//         {/* Top bar search only for larger screens */}
//         <div className="hidden md:flex md:justify-between mb-4 gap-2">
//           <input
//             placeholder="Search parts..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="p-2 border border-gray-400 rounded w-1/2"
//           />
//           <button
//             onClick={handleGoToCheckout}
//             className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
//           >
//             Checkout ({cart.reduce((sum, i) => sum + (i.quantity || 1), 0)})
//           </button>
//         </div>

//         {/* VIN + Price filter */}
//         <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
//           <div className="flex items-center gap-2 flex-1">
//             <input
//               placeholder="Enter VIN to decode"
//               value={vin}
//               onChange={(e) => setVin(e.target.value)}
//               className="p-2 border border-gray-400 rounded w-full md:w-2/3"
//             />
//             <button onClick={handleVinDecode} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900">
//               Decode VIN
//             </button>
//           </div>

//           <div className="flex gap-2 flex-1 md:justify-end">
//             <input
//               type="number"
//               placeholder="Min"
//               value={priceFilter.min}
//               onChange={(e) => setPriceFilter({ ...priceFilter, min: e.target.value })}
//               className="p-2 border border-gray-400 rounded w-24"
//             />
//             <input
//               type="number"
//               placeholder="Max"
//               value={priceFilter.max}
//               onChange={(e) => setPriceFilter({ ...priceFilter, max: e.target.value })}
//               className="p-2 border border-gray-400 rounded w-24"
//             />
//             <button
//               onClick={applyPriceFilter}
//               className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
//             >
//               Apply
//             </button>
//           </div>
//         </div>

//         {/* Parts grid */}
//         {loadingParts ? (
//           <p className="text-gray-700">Loading parts…</p>
//         ) : paginatedParts.length === 0 ? (
//           <p className="text-gray-700 text-center mt-10">❌ No matching parts found</p>
//         ) : (
//           <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//             {paginatedParts.map((p) => (
//               <div key={p._id} className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow">
//                 <div className="w-full h-40 flex justify-center items-center bg-gray-200">
//                   <img
//                     src={p.images?.[0] ? `http://localhost:6003/uploads/${p.images[0]}` : "https://via.placeholder.com/300"}
//                     alt={p.partName}
//                     className="max-w-full max-h-full object-contain"
//                   />
//                 </div>
//                 <div className="flex-1 mt-2">
//                   <h4 className="font-bold text-lg">{p.partName}</h4>
//                   <p className="text-gray-700">{p.brand}</p>
//                   <p className="text-red-600 font-semibold">₹{p.price} {p.currency}</p>
//                 </div>
//                 <div className="flex gap-2 mt-2">
//                   <button
//                     onClick={() => navigate(`/parts/${p._id}`)}
//                     className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
//                   >
//                     View Details
//                   </button>
//                   <button
//                     onClick={() => handleAddToCart(p)}
//                     className="flex-1 bg-red-600 text-white rounded py-1 hover:bg-red-700"
//                   >
//                     Add to Cart
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex justify-center gap-4 mt-4">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((p) => p - 1)}
//               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
//             >
//               Prev
//             </button>
//             <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage((p) => p + 1)}
//               className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
//             >
//               Next
//             </button>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }


// src/pages/CategoryPage.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [parts, setParts] = useState([]);
  const [filteredParts, setFilteredParts] = useState([]);
  const [search, setSearch] = useState("");
  const [vin, setVin] = useState("");
  const [loadingParts, setLoadingParts] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;
  const CACHE_KEY = "category_parts_cache";

  const [cart, setCart] = useState(() => {
    if (location.state?.cart?.length > 0) return location.state.cart;
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const key = user ? `cart_${user.email}` : "cart_guest";
    return JSON.parse(localStorage.getItem(key)) || [];
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const key = user ? `cart_${user.email}` : "cart_guest";
    localStorage.setItem(key, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      setCategories(parsed.categories || []);
      setParts(parsed.parts || []);
      setFilteredParts(parsed.parts || []);
      if (parsed.categories?.length) setSelectedCat(parsed.categories[0]);
    } else fetchCategoriesAndParts();
  }, []);
// https://newb-1.onrender.com
  async function fetchCategoriesAndParts() {
    setLoadingParts(true);
    try {
      const catRes = await fetch("https://newb-1.onrender.com/api/categories");
      const categoriesData = await catRes.json();
      const partsRes = await fetch("https://newb-1.onrender.com/api/parts");
      const partsData = await partsRes.json();

      setCategories(categoriesData);
      setParts(partsData);
      setFilteredParts(partsData);
      if (categoriesData.length) setSelectedCat(categoriesData[0]);

      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ categories: categoriesData, parts: partsData })
      );
    } catch (err) {
      console.error("Failed loading categories or parts", err);
    } finally {
      setLoadingParts(false);
    }
  }

  useEffect(() => {
    if (!selectedCat) return;
    let data = parts.filter(
      (p) => p.category === selectedCat._id || p.category?._id === selectedCat._id
    );
    const term = search.toLowerCase().trim();
    if (term) {
      data = data.filter(
        (p) =>
          p.partName?.toLowerCase().includes(term) ||
          p.brand?.toLowerCase().includes(term) ||
          p.partNumber?.toLowerCase().includes(term) ||
          p.oemNumber?.toLowerCase().includes(term)
      );
    }
    setFilteredParts(data);
    setCurrentPage(1);
  }, [selectedCat, search, parts]);

  const handleAddToCart = (part) => {
    const existing = cart.find((i) => i._id === part._id);
    const updated = existing
      ? cart.map((i) => (i._id === part._id ? { ...i, quantity: (i.quantity || 1) + 1 } : i))
      : [...cart, { ...part, quantity: 1 }];
    setCart(updated);
  };

  const handleGoToCheckout = () => navigate("/checkout", { state: { cart } });

  const handleVinDecode = async () => {
    if (!vin) return alert("Enter VIN");
    try {
      const res = await fetch(`https://newb-1.onrender.com/decode-vin/${vin}`);
      const json = await res.json();
      const partsData = Array.isArray(json.relevantParts) ? json.relevantParts : [];
      setParts(partsData);
      setFilteredParts(partsData);
    } catch (err) {
      console.error(err);
      alert("VIN decode failed");
    }
  };

  const [priceFilter, setPriceFilter] = useState({ min: "", max: "" });
  const applyPriceFilter = () => {
    const min = parseFloat(priceFilter.min) || 0;
    const max = parseFloat(priceFilter.max) || Infinity;
    const filtered = parts.filter((p) => Number(p.price) >= min && Number(p.price) <= max);
    setFilteredParts(filtered);
    setCurrentPage(1);
  };

  // Pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const safeFilteredParts = Array.isArray(filteredParts) ? filteredParts : [];
  const paginatedParts = safeFilteredParts.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(safeFilteredParts.length / itemsPerPage);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    // <div className="min-h-screen bg-gray-50">
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Mobile Header */}

      <div className="md:hidden p-2 flex justify-between items-center bg-red-600 text-white">
        <h3 className="font-bold">Categories</h3>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white font-bold text-xl"
        >
          {sidebarOpen ? "✖" : "☰"}
        </button>
      </div>

      <div className="flex">

        {/* Sidebar */}


        <aside
          className={`bg-gray-100 p-4 md:sticky md:top-0 h-auto md:h-screen overflow-y-auto transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 fixed md:relative z-20 w-64`}
        >
          <h3 className="text-red-600 font-bold text-xl mb-4 hidden md:block">Categories</h3>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li
                key={cat._id}
                className={`p-2 rounded cursor-pointer ${selectedCat?._id === cat._id
                  ? "bg-red-100 font-semibold"
                  : "hover:bg-gray-200"
                  }`}
                onClick={() => {
                  setSelectedCat(cat);
                  setSidebarOpen(false);
                }}
              >
                {cat.name}
              </li>
            ))}
          </ul>
        </aside>

        {/* Overlay (mobile only) */}
        {/* {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )} */}
        {/* REMOVE THIS BLOCK COMPLETELY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-10 z-30 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        {/* MAIN CONTENT */}
        <main className="flex-1 p-4">

          {/* Search + Checkout */}
          <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-2">
            <input
              placeholder="Search parts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="p-2 border border-gray-400 rounded w-full md:w-1/2"
            />
            <button
              onClick={handleGoToCheckout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Checkout ({cart.reduce((s, i) => s + (i.quantity || 1), 0)})
            </button>
          </div>

          {/* VIN + Price filter */}
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
            <div className="flex items-center gap-2 flex-1">
              <input
                placeholder="Enter VIN to decode"
                value={vin}
                onChange={(e) => setVin(e.target.value)}
                className="p-2 border border-gray-400 rounded w-full md:w-2/3"
              />
              <button
                onClick={handleVinDecode}
                className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
              >
                Decode VIN
              </button>
            </div>

            <div className="flex gap-2 flex-1 md:justify-end">
              <input
                type="number"
                placeholder="Min"
                value={priceFilter.min}
                onChange={(e) =>
                  setPriceFilter({ ...priceFilter, min: e.target.value })
                }
                className="p-2 border border-gray-400 rounded w-24"
              />
              <input
                type="number"
                placeholder="Max"
                value={priceFilter.max}
                onChange={(e) =>
                  setPriceFilter({ ...priceFilter, max: e.target.value })
                }
                className="p-2 border border-gray-400 rounded w-24"
              />
              <button
                onClick={applyPriceFilter}
                className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
              >
                Apply
              </button>
            </div>
          </div>

          {/* Parts grid */}
          {loadingParts ? (
            <p className="text-gray-700">Loading parts…</p>
          ) : paginatedParts.length === 0 ? (
            <p className="text-gray-700 text-center mt-10">
              ❌ No matching parts found
            </p>
          ) : (
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {paginatedParts.map((p) => (
                <div
                  key={p._id}
                  className="border border-gray-300 rounded p-2 bg-white flex flex-col hover:shadow-lg transition-shadow"
                >
                  <div className="w-full h-40 flex justify-center items-center bg-gray-200">
                    {/* https://newb-1.onrender.com */}
                    <img
                      src={
                        p.images?.[0]
                          ? `https://newb-1.onrender.com/uploads/${p.images[0]}`
                          : "https://via.placeholder.com/300"
                      }
                      alt={p.partName}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 mt-2">
                    <h4 className="font-bold text-lg">{p.partName}</h4>
                    <p className="text-gray-700">{p.brand}</p>
                    <p className="text-red-600 font-semibold">
                      ₹{p.price} {p.currency}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => navigate(`/part/${p._id}`)}
                      className="flex-1 bg-black text-white rounded py-1 hover:bg-gray-900"
                    >
                      View Details
                    </button>

                    <button
                      disabled={cart.some((i) => i._id === p._id)}
                      onClick={() => handleAddToCart(p)}
                      className={`flex-1 rounded py-1 ${cart.some((i) => i._id === p._id)
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-red-600 text-white hover:bg-red-700"
                        }`}
                    >
                      {cart.some((i) => i._id === p._id)
                        ? "Added"
                        : "Add to Cart"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-4 mt-4">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
              >
                Prev
              </button>

              <span className="text-gray-700">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:bg-black"
              >
                Next
              </button>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}