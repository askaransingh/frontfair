
// // // // // import React, { useState, useEffect } from "react";
// // // // // import { useLocation } from "react-router-dom";
// // // // // import "./Invoice.css";
// // // // // import AdminNavbar from "./AdminNavbar";

// // // // // function Invoice() {
// // // // //   const location = useLocation();
// // // // //   const order = location.state?.order;

// // // // //   const [tab, setTab] = useState("create");
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [paymentUrl, setPaymentUrl] = useState("");
// // // // //   const [invoices, setInvoices] = useState([]);

// // // // //   // ✅ AUTO-FILLED CUSTOMER INFO
// // // // //   const [customerName, setCustomerName] = useState(order?.userName || "");
// // // // //   const [customerEmail, setCustomerEmail] = useState(order?.email || "");
// // // // //   const [customerPhone, setCustomerPhone] = useState(order?.phone || "");

// // // // //   // ✅ AUTO-FILLED ADDRESSES
// // // // //   const [shippingAddress, setShippingAddress] = useState(order?.shippingAddress || {});
// // // // //   const [billingAddress, setBillingAddress] = useState(order?.billingAddress || {});
// // // // //   const [companyAddress, setCompanyAddress] = useState(order?.companyAddress || {});

// // // // //   // ✅ AUTO-FILLED INVOICE DATA
// // // // //   const [invoiceData, setInvoiceData] = useState({
// // // // //     companyName: "FairDeal Truck Parts",
// // // // //     invoiceNumber: "",
// // // // //     date: new Date().toISOString().slice(0, 10),
// // // // //     dueDate: "",
// // // // //     terms: "Due on receipt",
// // // // //     gstRate: 5,
// // // // //     currency: "CAD",
// // // // //     items:
// // // // //       order?.items?.map((item) => ({
// // // // //         date: new Date().toISOString().slice(0, 10),
// // // // //         description: item.partName,
// // // // //         qty: item.quantity,
// // // // //         unitPrice: item.price,
// // // // //       })) || [],
// // // // //   });

// // // // //   // ✅ Generate invoice number once
// // // // //   useEffect(() => {
// // // // //     setInvoiceData((prev) => ({
// // // // //       ...prev,
// // // // //       invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
// // // // //     }));
// // // // //   }, []);

// // // // //   // ================= CALCULATIONS =================
// // // // //   const safeNum = (v) => (isNaN(Number(v)) ? 0 : Number(v));

// // // // //   const totals = invoiceData.items.reduce(
// // // // //     (acc, item) => {
// // // // //       acc.subtotal += safeNum(item.qty) * safeNum(item.unitPrice);
// // // // //       return acc;
// // // // //     },
// // // // //     { subtotal: 0 }
// // // // //   );

// // // // //   totals.gst = (totals.subtotal * invoiceData.gstRate) / 100;
// // // // //   totals.total = totals.subtotal + totals.gst;

// // // // //   // ================= HANDLERS =================
// // // // //   const handleItemChange = (i, field, value) => {
// // // // //     const items = [...invoiceData.items];
// // // // //     items[i][field] = value;
// // // // //     setInvoiceData({ ...invoiceData, items });
// // // // //   };

// // // // //   const addItem = () => {
// // // // //     setInvoiceData({
// // // // //       ...invoiceData,
// // // // //       items: [...invoiceData.items, { date: "", description: "", qty: 1, unitPrice: 0 }],
// // // // //     });
// // // // //   };

// // // // //   const removeItem = (i) => {
// // // // //     setInvoiceData({
// // // // //       ...invoiceData,
// // // // //       items: invoiceData.items.filter((_, idx) => idx !== i),
// // // // //     });
// // // // //   };

// // // // //   // ================= SEND INVOICE =================
// // // // //   const handleSubmit = async (e) => {
// // // // //     e.preventDefault();
// // // // //     setLoading(true);

// // // // //     try {
// // // // //       const payload = {
// // // // //         customerEmail,
// // // // //         customerPhone,
// // // // //         invoiceData: {
// // // // //           ...invoiceData,
// // // // //           customerName,
// // // // //           shippingAddress,
// // // // //           billingAddress,
// // // // //           companyAddress,
// // // // //           subtotal: totals.subtotal,
// // // // //           gst: totals.gst,
// // // // //           total: totals.total,
// // // // //         },
// // // // //       };

// // // // //       const res = await fetch("http://localhost:8008/create-invoice", {
// // // // //         method: "POST",
// // // // //         headers: { "Content-Type": "application/json" },
// // // // //         body: JSON.stringify(payload),
// // // // //       });

// // // // //       const data = await res.json();
// // // // //       if (data.success) {
// // // // //         setPaymentUrl(data.paymentUrl);
// // // // //         alert("✅ Invoice created & sent");
// // // // //       } else {
// // // // //         alert(data.error || "Invoice failed");
// // // // //       }
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       alert("Server error");
// // // // //     } finally {
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   // ================= FETCH INVOICES =================
// // // // //   const fetchInvoices = async () => {
// // // // //     const res = await fetch("https://invoice-14.onrender.com/invoices");
// // // // //     const data = await res.json();
// // // // //     setInvoices(data.reverse());
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     fetchInvoices();
// // // // //   }, []);

// // // // //   // ================= UI =================
// // // // //   return (
// // // // //     <>
// // // // //       <AdminNavbar />
// // // // //       <div className="container">
// // // // //         <nav>
// // // // //           <h1>Admin Invoice Panel</h1>
// // // // //           <button onClick={() => setTab("create")}>Create Invoice</button>
// // // // //           <button onClick={() => setTab("list")}>Invoice List</button>
// // // // //         </nav>

// // // // //         <hr />

// // // // //         {tab === "create" && (
// // // // //           <form onSubmit={handleSubmit} className="create-invoice">
// // // // //             <h2>Create Invoice (Auto-filled)</h2>

// // // // //             <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
// // // // //             <input value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
// // // // //             <input
// // // // //               placeholder="Customer Phone"
// // // // //               value={customerPhone}
// // // // //               onChange={(e) => setCustomerPhone(e.target.value)}
// // // // //             />

// // // // //             <input value={invoiceData.invoiceNumber} readOnly />
// // // // //             <input type="date" value={invoiceData.date} onChange={(e) => setInvoiceData({ ...invoiceData, date: e.target.value })} />
// // // // //             <input type="date" value={invoiceData.dueDate} onChange={(e) => setInvoiceData({ ...invoiceData, dueDate: e.target.value })} />

// // // // //             <h3>Shipping Address</h3>
// // // // //             {["street", "city", "province", "postalCode", "country"].map((f) => (
// // // // //               <input key={f} placeholder={f} value={shippingAddress[f] || ""} onChange={(e) => setShippingAddress({ ...shippingAddress, [f]: e.target.value })} />
// // // // //             ))}

// // // // //             <h3>Billing Address</h3>
// // // // //             {["street", "city", "province", "postalCode", "country"].map((f) => (
// // // // //               <input key={f} placeholder={f} value={billingAddress[f] || ""} onChange={(e) => setBillingAddress({ ...billingAddress, [f]: e.target.value })} />
// // // // //             ))}

// // // // //             <h3>Items</h3>
// // // // //             {invoiceData.items.map((item, i) => (
// // // // //               <div key={i}>
// // // // //                 <input value={item.description} onChange={(e) => handleItemChange(i, "description", e.target.value)} />
// // // // //                 <input type="number" value={item.qty} onChange={(e) => handleItemChange(i, "qty", e.target.value)} />
// // // // //                 <input type="number" value={item.unitPrice} onChange={(e) => handleItemChange(i, "unitPrice", e.target.value)} />
// // // // //                 <button type="button" onClick={() => removeItem(i)}>X</button>
// // // // //               </div>
// // // // //             ))}
// // // // //             <button type="button" onClick={addItem}>Add Item</button>

// // // // //             <h3>Total: ${totals.total.toFixed(2)} CAD</h3>

// // // // //             <button type="submit" disabled={loading}>
// // // // //               {loading ? "Sending..." : "Send Invoice"}
// // // // //             </button>

// // // // //             {paymentUrl && (
// // // // //               <a href={paymentUrl} target="_blank" rel="noreferrer">
// // // // //                 💳 Pay Now
// // // // //               </a>
// // // // //             )}
// // // // //           </form>
// // // // //         )}

// // // // //         {tab === "list" && (
// // // // //           <table>
// // // // //             <thead>
// // // // //               <tr>
// // // // //                 <th>Invoice</th>
// // // // //                 <th>Email</th>
// // // // //                 <th>Total</th>
// // // // //                 <th>Status</th>
// // // // //               </tr>
// // // // //             </thead>
// // // // //             <tbody>
// // // // //               {invoices.map((i, idx) => (
// // // // //                 <tr key={idx}>
// // // // //                   <td>{i.invoiceNumber}</td>
// // // // //                   <td>{i.customerEmail}</td>
// // // // //                   <td>${i.total}</td>
// // // // //                   <td>{i.paid ? "Paid" : "Pending"}</td>
// // // // //                 </tr>
// // // // //               ))}
// // // // //             </tbody>
// // // // //           </table>
// // // // //         )}
// // // // //       </div>
// // // // //     </>
// // // // //   );
// // // // // }

// // // // // export default Invoice;

// // // // import React, { useEffect, useState } from "react";
// // // // import { useLocation } from "react-router-dom";
// // // // import AdminNavbar from "./AdminNavbar";

// // // // export default function Invoice() {
// // // //   const location = useLocation();

// // // //   /* ================= CACHE ================= */
// // // //   const ORDER_CACHE = "invoice_order_cache";
// // // //   const LIST_CACHE = "invoice_list_cache";

// // // //   const cachedOrder =
// // // //     location.state?.order ||
// // // //     JSON.parse(localStorage.getItem(ORDER_CACHE));

// // // //   useEffect(() => {
// // // //     if (location.state?.order) {
// // // //       localStorage.setItem(
// // // //         ORDER_CACHE,
// // // //         JSON.stringify(location.state.order)
// // // //       );
// // // //     }
// // // //   }, [location.state]);

// // // //   const order = cachedOrder;

// // // //   /* ================= STATE ================= */
// // // //   const [tab, setTab] = useState("create");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [paymentUrl, setPaymentUrl] = useState("");
// // // //   const [invoices, setInvoices] = useState([]);

// // // //   const [customerName, setCustomerName] = useState(order?.userName || "");
// // // //   const [customerEmail, setCustomerEmail] = useState(order?.email || "");
// // // //   const [customerPhone, setCustomerPhone] = useState(order?.phone || "");

// // // //   const [shippingAddress, setShippingAddress] = useState(order?.shippingAddress || {});
// // // //   const [billingAddress, setBillingAddress] = useState(order?.billingAddress || {});
// // // //   const [companyAddress] = useState(order?.companyAddress || {});

// // // //   const [invoiceData, setInvoiceData] = useState({
// // // //     companyName: "FairDeal Truck Parts",
// // // //     invoiceNumber: "",
// // // //     date: new Date().toISOString().slice(0, 10),
// // // //     dueDate: "",
// // // //     terms: "Due on receipt",
// // // //     gstRate: 5,
// // // //     currency: "CAD",
// // // //     items:
// // // //       order?.items?.map((i) => ({
// // // //         description: i.partName,
// // // //         qty: i.quantity,
// // // //         unitPrice: i.price,
// // // //       })) || [],
// // // //   });

// // // //   /* ================= INIT ================= */
// // // //   useEffect(() => {
// // // //     setInvoiceData((p) => ({
// // // //       ...p,
// // // //       invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
// // // //     }));
// // // //   }, []);

// // // //   /* ================= CALCULATIONS ================= */
// // // //   const subtotal = invoiceData.items.reduce(
// // // //     (a, i) => a + Number(i.qty || 0) * Number(i.unitPrice || 0),
// // // //     0
// // // //   );
// // // //   const gst = (subtotal * invoiceData.gstRate) / 100;
// // // //   const total = subtotal + gst;

// // // //   /* ================= ITEMS ================= */
// // // //   const addItem = () =>
// // // //     setInvoiceData({
// // // //       ...invoiceData,
// // // //       items: [...invoiceData.items, { description: "", qty: 1, unitPrice: 0 }],
// // // //     });

// // // //   const updateItem = (i, k, v) => {
// // // //     const items = [...invoiceData.items];
// // // //     items[i][k] = v;
// // // //     setInvoiceData({ ...invoiceData, items });
// // // //   };

// // // //   const removeItem = (i) =>
// // // //     setInvoiceData({
// // // //       ...invoiceData,
// // // //       items: invoiceData.items.filter((_, idx) => idx !== i),
// // // //     });

// // // //   /* ================= SEND ================= */
// // // //   const submitInvoice = async (e) => {
// // // //     e.preventDefault();
// // // //     setLoading(true);

// // // //     try {
// // // //       const payload = {
// // // //         customerEmail,
// // // //         customerPhone,
// // // //         invoiceData: {
// // // //           ...invoiceData,
// // // //           customerName,
// // // //           shippingAddress,
// // // //           billingAddress,
// // // //           companyAddress,
// // // //           subtotal,
// // // //           gst,
// // // //           total,
// // // //         },
// // // //       };

// // // //       const res = await fetch("http://localhost:8008/create-invoice", {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify(payload),
// // // //       });

// // // //       const data = await res.json();
// // // //       if (data.success) {
// // // //         setPaymentUrl(data.paymentUrl);
// // // //         alert("Invoice sent successfully");
// // // //       } else {
// // // //         alert("Invoice failed");
// // // //       }
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   /* ================= FETCH LIST ================= */
// // // //   useEffect(() => {
// // // //     fetch("https://invoice-14.onrender.com/invoices")
// // // //       .then((r) => r.json())
// // // //       .then((d) => {
// // // //         setInvoices(d.reverse());
// // // //         localStorage.setItem(LIST_CACHE, JSON.stringify(d.reverse()));
// // // //       })
// // // //       .catch(() => {
// // // //         const cached = localStorage.getItem(LIST_CACHE);
// // // //         if (cached) setInvoices(JSON.parse(cached));
// // // //       });
// // // //   }, []);

// // // //   /* ================= UI ================= */
// // // //   return (
// // // //     <>
// // // //       <AdminNavbar />

// // // //       <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
// // // //         <div className="flex flex-col md:flex-row justify-between items-center mb-6">
// // // //           <h1 className="text-2xl font-bold text-red-600">
// // // //             Invoice Management
// // // //           </h1>
// // // //           <div className="flex gap-2">
// // // //             <button
// // // //               onClick={() => setTab("create")}
// // // //               className={`px-4 py-2 rounded ${
// // // //                 tab === "create"
// // // //                   ? "bg-black text-white"
// // // //                   : "bg-gray-300"
// // // //               }`}
// // // //             >
// // // //               Create Invoice
// // // //             </button>
// // // //             <button
// // // //               onClick={() => setTab("list")}
// // // //               className={`px-4 py-2 rounded ${
// // // //                 tab === "list"
// // // //                   ? "bg-black text-white"
// // // //                   : "bg-gray-300"
// // // //               }`}
// // // //             >
// // // //               Invoice List
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {/* CREATE */}
// // // //         {tab === "create" && (
// // // //           <form
// // // //             onSubmit={submitInvoice}
// // // //             className="bg-white p-4 rounded shadow max-w-4xl mx-auto space-y-4"
// // // //           >
// // // //             <h2 className="font-semibold text-lg">Customer Info</h2>

// // // //             <div className="grid md:grid-cols-3 gap-3">
// // // //               <input className="input" value={customerName} onChange={e=>setCustomerName(e.target.value)} />
// // // //               <input className="input" value={customerEmail} onChange={e=>setCustomerEmail(e.target.value)} />
// // // //               <input className="input" value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)} />
// // // //             </div>

// // // //             <h2 className="font-semibold text-lg">Items</h2>

// // // //             {invoiceData.items.map((i, idx) => (
// // // //               <div key={idx} className="grid grid-cols-4 gap-2">
// // // //                 <input className="input col-span-2" value={i.description} onChange={e=>updateItem(idx,"description",e.target.value)} />
// // // //                 <input className="input" type="number" value={i.qty} onChange={e=>updateItem(idx,"qty",e.target.value)} />
// // // //                 <input className="input" type="number" value={i.unitPrice} onChange={e=>updateItem(idx,"unitPrice",e.target.value)} />
// // // //                 <button type="button" onClick={()=>removeItem(idx)} className="text-red-600">✕</button>
// // // //               </div>
// // // //             ))}

// // // //             <button type="button" onClick={addItem} className="text-red-600">
// // // //               + Add Item
// // // //             </button>

// // // //             <div className="text-right font-semibold">
// // // //               Total: ${total.toFixed(2)} CAD
// // // //             </div>

// // // //             <button
// // // //               disabled={loading}
// // // //               className="w-full bg-black text-white py-2 rounded"
// // // //             >
// // // //               {loading ? "Sending..." : "Send Invoice"}
// // // //             </button>

// // // //             {paymentUrl && (
// // // //               <a
// // // //                 href={paymentUrl}
// // // //                 target="_blank"
// // // //                 rel="noreferrer"
// // // //                 className="block text-center text-red-600 font-semibold"
// // // //               >
// // // //                 💳 Pay Now
// // // //               </a>
// // // //             )}
// // // //           </form>
// // // //         )}

// // // //         {/* LIST */}
// // // //         {tab === "list" && (
// // // //           <div className="bg-white rounded shadow overflow-x-auto">
// // // //             <table className="min-w-full text-sm">
// // // //               <thead className="bg-black text-white">
// // // //                 <tr>
// // // //                   <th className="p-2">Invoice</th>
// // // //                   <th>Email</th>
// // // //                   <th>Total</th>
// // // //                   <th>Status</th>
// // // //                 </tr>
// // // //               </thead>
// // // //               <tbody>
// // // //                 {invoices.map((i, idx) => (
// // // //                   <tr key={idx} className="border-b">
// // // //                     <td className="p-2">{i.invoiceNumber}</td>
// // // //                     <td>{i.customerEmail}</td>
// // // //                     <td>${i.total}</td>
// // // //                     <td>{i.paid ? "Paid" : "Pending"}</td>
// // // //                   </tr>
// // // //                 ))}
// // // //               </tbody>
// // // //             </table>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </>
// // // //   );
// // // // }

// // // import React, { useEffect, useState } from "react";
// // // import { useLocation } from "react-router-dom";
// // // import AdminNavbar from "./AdminNavbar";

// // // export default function Invoice() {
// // //   const { state } = useLocation();
// // //   const order = state?.order || {};

// // //   const DRAFT_KEY = "invoice_draft_cache";
// // //   const LIST_KEY = "invoice_list_cache";

// // //   const [tab, setTab] = useState("create");
// // //   const [loading, setLoading] = useState(false);
// // //   const [paymentUrl, setPaymentUrl] = useState("");
// // //   const [invoices, setInvoices] = useState([]);

// // //   /* ================= FORM STATE ================= */
// // //   const [form, setForm] = useState(() => {
// // //     const cached = localStorage.getItem(DRAFT_KEY);
// // //     return cached
// // //       ? JSON.parse(cached)
// // //       : {
// // //           customerName: order.userName || "",
// // //           customerEmail: order.email || "",
// // //           customerPhone: order.phone || "",
// // //           invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
// // //           date: new Date().toISOString().slice(0, 10),
// // //           dueDate: "",
// // //           gstRate: 5,
// // //           currency: "CAD",
// // //           shippingAddress: order.shippingAddress || {},
// // //           billingAddress: order.billingAddress || {},
// // //           items:
// // //             order.items?.map((i) => ({
// // //               description: i.partName,
// // //               qty: i.quantity,
// // //               unitPrice: i.price,
// // //             })) || [],
// // //         };
// // //   });

// // //   /* ================= AUTO CACHE ================= */
// // //   useEffect(() => {
// // //     localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
// // //   }, [form]);

// // //   /* ================= TOTALS ================= */
// // //   const subtotal = form.items.reduce(
// // //     (s, i) => s + Number(i.qty || 0) * Number(i.unitPrice || 0),
// // //     0
// // //   );
// // //   const gst = (subtotal * form.gstRate) / 100;
// // //   const total = subtotal + gst;

// // //   /* ================= INVOICE SUBMIT ================= */
// // //   const submitInvoice = async (e) => {
// // //     e.preventDefault();
// // //     setLoading(true);

// // //     try {
// // //       const res = await fetch("http://localhost:8008/create-invoice", {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({
// // //           customerEmail: form.customerEmail,
// // //           customerPhone: form.customerPhone,
// // //           invoiceData: { ...form, subtotal, gst, total },
// // //         }),
// // //       });

// // //       const data = await res.json();

// // //       if (data.success) {
// // //         setPaymentUrl(data.paymentUrl);
// // //         localStorage.removeItem(DRAFT_KEY);
// // //         alert("Invoice sent successfully");
// // //       } else {
// // //         alert("Invoice failed");
// // //       }
// // //     } catch {
// // //       alert("Server error");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   /* ================= FETCH INVOICES ================= */
// // //   useEffect(() => {
// // //     fetch("https://invoice-14.onrender.com/invoices")
// // //       .then((r) => r.json())
// // //       .then((d) => {
// // //         const list = d.reverse();
// // //         setInvoices(list);
// // //         localStorage.setItem(LIST_KEY, JSON.stringify(list));
// // //       })
// // //       .catch(() => {
// // //         const cached = localStorage.getItem(LIST_KEY);
// // //         if (cached) setInvoices(JSON.parse(cached));
// // //       });
// // //   }, []);

// // //   /* ================= UI ================= */
// // //   return (
// // //     <>
// // //       <AdminNavbar />

// // //       <div className="min-h-screen bg-gray-100 p-4 md:p-6">
// // //         {/* HEADER */}
// // //         <div className="flex justify-between items-center mb-6">
// // //           <h1 className="text-2xl font-bold text-red-600">
// // //             Invoice Management
// // //           </h1>

// // //           <div className="flex gap-2">
// // //             <button
// // //               onClick={() => setTab("create")}
// // //               className={`px-4 py-2 rounded ${
// // //                 tab === "create"
// // //                   ? "bg-black text-white"
// // //                   : "bg-gray-300"
// // //               }`}
// // //             >
// // //               Create
// // //             </button>
// // //             <button
// // //               onClick={() => setTab("list")}
// // //               className={`px-4 py-2 rounded ${
// // //                 tab === "list"
// // //                   ? "bg-black text-white"
// // //                   : "bg-gray-300"
// // //               }`}
// // //             >
// // //               Invoices
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* ================= CREATE ================= */}
// // //         {tab === "create" && (
// // //           <form
// // //             onSubmit={submitInvoice}
// // //             className="bg-white shadow rounded-lg p-6 space-y-4"
// // //           >
// // //             <div className="grid md:grid-cols-3 gap-4">
// // //               <input
// // //                 className="input"
// // //                 placeholder="Customer Name"
// // //                 value={form.customerName}
// // //                 onChange={(e) =>
// // //                   setForm({ ...form, customerName: e.target.value })
// // //                 }
// // //               />
// // //               <input
// // //                 className="input"
// // //                 placeholder="Email"
// // //                 value={form.customerEmail}
// // //                 onChange={(e) =>
// // //                   setForm({ ...form, customerEmail: e.target.value })
// // //                 }
// // //               />
// // //               <input
// // //                 className="input"
// // //                 placeholder="Phone"
// // //                 value={form.customerPhone}
// // //                 onChange={(e) =>
// // //                   setForm({ ...form, customerPhone: e.target.value })
// // //                 }
// // //               />
// // //             </div>

// // //             <div className="grid md:grid-cols-3 gap-4">
// // //               <input className="input" value={form.invoiceNumber} readOnly />
// // //               <input
// // //                 className="input"
// // //                 type="date"
// // //                 value={form.date}
// // //                 onChange={(e) =>
// // //                   setForm({ ...form, date: e.target.value })
// // //                 }
// // //               />
// // //               <input
// // //                 className="input"
// // //                 type="date"
// // //                 value={form.dueDate}
// // //                 onChange={(e) =>
// // //                   setForm({ ...form, dueDate: e.target.value })
// // //                 }
// // //               />
// // //             </div>

// // //             {/* ITEMS */}
// // //             <div>
// // //               <h3 className="font-semibold text-black mb-2">Items</h3>
// // //               {form.items.map((item, i) => (
// // //                 <div
// // //                   key={i}
// // //                   className="grid grid-cols-4 gap-2 mb-2"
// // //                 >
// // //                   <input
// // //                     className="input col-span-2"
// // //                     value={item.description}
// // //                     onChange={(e) => {
// // //                       const items = [...form.items];
// // //                       items[i].description = e.target.value;
// // //                       setForm({ ...form, items });
// // //                     }}
// // //                   />
// // //                   <input
// // //                     type="number"
// // //                     className="input"
// // //                     value={item.qty}
// // //                     onChange={(e) => {
// // //                       const items = [...form.items];
// // //                       items[i].qty = e.target.value;
// // //                       setForm({ ...form, items });
// // //                     }}
// // //                   />
// // //                   <input
// // //                     type="number"
// // //                     className="input"
// // //                     value={item.unitPrice}
// // //                     onChange={(e) => {
// // //                       const items = [...form.items];
// // //                       items[i].unitPrice = e.target.value;
// // //                       setForm({ ...form, items });
// // //                     }}
// // //                   />
// // //                 </div>
// // //               ))}
// // //             </div>

// // //             {/* TOTAL */}
// // //             <div className="text-right text-lg font-bold text-black">
// // //               Total: ${total.toFixed(2)} {form.currency}
// // //             </div>

// // //             <button
// // //               disabled={loading}
// // //               className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
// // //             >
// // //               {loading ? "Sending..." : "Send Invoice"}
// // //             </button>

// // //             {paymentUrl && (
// // //               <a
// // //                 href={paymentUrl}
// // //                 target="_blank"
// // //                 rel="noreferrer"
// // //                 className="block text-center mt-2 text-blue-600 underline"
// // //               >
// // //                 💳 Pay Now
// // //               </a>
// // //             )}
// // //           </form>
// // //         )}

// // //         {/* ================= LIST ================= */}
// // //         {tab === "list" && (
// // //           <div className="bg-white shadow rounded-lg p-4 overflow-x-auto">
// // //             <table className="w-full text-sm">
// // //               <thead className="bg-black text-white">
// // //                 <tr>
// // //                   <th className="p-2">Invoice</th>
// // //                   <th className="p-2">Email</th>
// // //                   <th className="p-2">Total</th>
// // //                   <th className="p-2">Status</th>
// // //                 </tr>
// // //               </thead>
// // //               <tbody>
// // //                 {invoices.map((i, idx) => (
// // //                   <tr key={idx} className="border-b">
// // //                     <td className="p-2">{i.invoiceNumber}</td>
// // //                     <td className="p-2">{i.customerEmail}</td>
// // //                     <td className="p-2">${i.total}</td>
// // //                     <td className="p-2">
// // //                       {i.paid ? "✅ Paid" : "⏳ Pending"}
// // //                     </td>
// // //                   </tr>
// // //                 ))}
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* Tailwind input helper */}
// // //       <style>{`
// // //         .input {
// // //           border: 1px solid #ccc;
// // //           padding: 8px;
// // //           border-radius: 6px;
// // //           width: 100%;
// // //         }
// // //       `}</style>
// // //     </>
// // //   );
// // // }


// // import React, { useState, useEffect } from "react";
// // import { useLocation } from "react-router-dom";
// // import "./Invoice.css";
// // import AdminNavbar from "./AdminNavbar";

// // function Invoice() {
// //   const location = useLocation();
// //   const order = location.state?.order;

// //   const [tab, setTab] = useState("create");
// //   const [loading, setLoading] = useState(false);
// //   const [paymentUrl, setPaymentUrl] = useState("");
// //   const [invoices, setInvoices] = useState([]);

// //   // ✅ AUTO-FILLED CUSTOMER INFO
// //   const [customerName, setCustomerName] = useState(order?.userName || "");
// //   const [customerEmail, setCustomerEmail] = useState(order?.email || "");
// //   const [customerPhone, setCustomerPhone] = useState(order?.phone || "");

// //   // ✅ AUTO-FILLED ADDRESSES
// //   const [shippingAddress, setShippingAddress] = useState(order?.shippingAddress || {});
// //   const [billingAddress, setBillingAddress] = useState(order?.billingAddress || {});
// //   const [companyAddress, setCompanyAddress] = useState(order?.companyAddress || {});

// //   // ✅ AUTO-FILLED INVOICE DATA
// //   const [invoiceData, setInvoiceData] = useState({
// //     companyName: "FairDeal Truck Parts",
// //     invoiceNumber: "",
// //     date: new Date().toISOString().slice(0, 10),
// //     dueDate: "",
// //     terms: "Due on receipt",
// //     gstRate: 5,
// //     currency: "CAD",
// //     items:
// //       order?.items?.map((item) => ({
// //         date: new Date().toISOString().slice(0, 10),
// //         description: item.partName,
// //         qty: item.quantity,
// //         unitPrice: item.price,
// //       })) || [],
// //   });

// //   // ✅ Generate invoice number once
// //   useEffect(() => {
// //     setInvoiceData((prev) => ({
// //       ...prev,
// //       invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
// //     }));
// //   }, []);

// //   // ================= CALCULATIONS =================
// //   const safeNum = (v) => (isNaN(Number(v)) ? 0 : Number(v));

// //   const totals = invoiceData.items.reduce(
// //     (acc, item) => {
// //       acc.subtotal += safeNum(item.qty) * safeNum(item.unitPrice);
// //       return acc;
// //     },
// //     { subtotal: 0 }
// //   );

// //   totals.gst = (totals.subtotal * invoiceData.gstRate) / 100;
// //   totals.total = totals.subtotal + totals.gst;

// //   // ================= HANDLERS =================
// //   const handleItemChange = (i, field, value) => {
// //     const items = [...invoiceData.items];
// //     items[i][field] = value;
// //     setInvoiceData({ ...invoiceData, items });
// //   };

// //   const addItem = () => {
// //     setInvoiceData({
// //       ...invoiceData,
// //       items: [...invoiceData.items, { date: "", description: "", qty: 1, unitPrice: 0 }],
// //     });
// //   };

// //   const removeItem = (i) => {
// //     setInvoiceData({
// //       ...invoiceData,
// //       items: invoiceData.items.filter((_, idx) => idx !== i),
// //     });
// //   };

// //   // ================= SEND INVOICE =================
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);

// //     try {
// //       const payload = {
// //         customerEmail,
// //         customerPhone,
// //         invoiceData: {
// //           ...invoiceData,
// //           customerName,
// //           shippingAddress,
// //           billingAddress,
// //           companyAddress,
// //           subtotal: totals.subtotal,
// //           gst: totals.gst,
// //           total: totals.total,
// //         },
// //       };

// //       const res = await fetch("http://localhost:8008/create-invoice", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(payload),
// //       });

// //       const data = await res.json();
// //       if (data.success) {
// //         setPaymentUrl(data.paymentUrl);
// //         alert("✅ Invoice created & sent");
// //       } else {
// //         alert(data.error || "Invoice failed");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       alert("Server error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // ================= FETCH INVOICES =================
// //   const fetchInvoices = async () => {
// //     const res = await fetch("https://invoice-14.onrender.com/invoices");
// //     const data = await res.json();
// //     setInvoices(data.reverse());
// //   };

// //   useEffect(() => {
// //     fetchInvoices();
// //   }, []);

// //   // ================= UI =================
// //   return (
// //     <>
// //       <AdminNavbar />
// //       <div className="container">
// //         <nav>
// //           <h1>Admin Invoice Panel</h1>
// //           <button onClick={() => setTab("create")}>Create Invoice</button>
// //           <button onClick={() => setTab("list")}>Invoice List</button>
// //         </nav>

// //         <hr />

// //         {tab === "create" && (
// //           <form onSubmit={handleSubmit} className="create-invoice">
// //             <h2>Create Invoice (Auto-filled)</h2>

// //             <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
// //             <input value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
// //             <input
// //               placeholder="Customer Phone"
// //               value={customerPhone}
// //               onChange={(e) => setCustomerPhone(e.target.value)}
// //             />

// //             <input value={invoiceData.invoiceNumber} readOnly />
// //             <input type="date" value={invoiceData.date} onChange={(e) => setInvoiceData({ ...invoiceData, date: e.target.value })} />
// //             <input type="date" value={invoiceData.dueDate} onChange={(e) => setInvoiceData({ ...invoiceData, dueDate: e.target.value })} />

// //             <h3>Shipping Address</h3>
// //             {["street", "city", "province", "postalCode", "country"].map((f) => (
// //               <input key={f} placeholder={f} value={shippingAddress[f] || ""} onChange={(e) => setShippingAddress({ ...shippingAddress, [f]: e.target.value })} />
// //             ))}

// //             <h3>Billing Address</h3>
// //             {["street", "city", "province", "postalCode", "country"].map((f) => (
// //               <input key={f} placeholder={f} value={billingAddress[f] || ""} onChange={(e) => setBillingAddress({ ...billingAddress, [f]: e.target.value })} />
// //             ))}

// //             <h3>Items</h3>
// //             {invoiceData.items.map((item, i) => (
// //               <div key={i}>
// //                 <input value={item.description} onChange={(e) => handleItemChange(i, "description", e.target.value)} />
// //                 <input type="number" value={item.qty} onChange={(e) => handleItemChange(i, "qty", e.target.value)} />
// //                 <input type="number" value={item.unitPrice} onChange={(e) => handleItemChange(i, "unitPrice", e.target.value)} />
// //                 <button type="button" onClick={() => removeItem(i)}>X</button>
// //               </div>
// //             ))}
// //             <button type="button" onClick={addItem}>Add Item</button>

// //             <h3>Total: ${totals.total.toFixed(2)} CAD</h3>

// //             <button type="submit" disabled={loading}>
// //               {loading ? "Sending..." : "Send Invoice"}
// //             </button>

// //             {paymentUrl && (
// //               <a href={paymentUrl} target="_blank" rel="noreferrer">
// //                 💳 Pay Now
// //               </a>
// //             )}
// //           </form>
// //         )}

// //         {tab === "list" && (
// //           <table>
// //             <thead>
// //               <tr>
// //                 <th>Invoice</th>
// //                 <th>Email</th>
// //                 <th>Total</th>
// //                 <th>Status</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {invoices.map((i, idx) => (
// //                 <tr key={idx}>
// //                   <td>{i.invoiceNumber}</td>
// //                   <td>{i.customerEmail}</td>
// //                   <td>${i.total}</td>
// //                   <td>{i.paid ? "Paid" : "Pending"}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         )}
// //       </div>
// //     </>
// //   );
// // }

// // export default Invoice; 


// // // Add cache in this page and design it and make it responsive design in a manner that it look professional and use combination of colour that we have red grey and black use tailwind css (make some professional look )

// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import AdminNavbar from "./AdminNavbar";

// export default function Invoice() {
//   const location = useLocation();
//   const order = location.state?.order || {};

//   const DRAFT_KEY = "invoice_draft_cache";
//   const INVOICE_LIST_KEY = "admin_invoice_list_cache";

//   const [tab, setTab] = useState("create");
//   const [loading, setLoading] = useState(false);
//   const [paymentUrl, setPaymentUrl] = useState("");
//   const [invoices, setInvoices] = useState([]);

//   /* ================= CUSTOMER ================= */
//   const [customerName, setCustomerName] = useState(order.userName || "");
//   const [customerEmail, setCustomerEmail] = useState(order.email || "");
//   const [customerPhone, setCustomerPhone] = useState(order.phone || "");

//   /* ================= ADDRESSES ================= */
//   const [shippingAddress, setShippingAddress] = useState(order.shippingAddress || {});
//   const [billingAddress, setBillingAddress] = useState(order.billingAddress || {});

//   /* ================= INVOICE ================= */
//   const [invoiceData, setInvoiceData] = useState({
//     invoiceNumber: "",
//     date: new Date().toISOString().slice(0, 10),
//     dueDate: "",
//     currency: "CAD",
//     gstRate: 5,
//     items: [],
//   });

//   /* ================= INIT ================= */
//   useEffect(() => {
//     setInvoiceData((p) => ({
//       ...p,
//       invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
//       items:
//         order.items?.map((i) => ({
//           description: i.partName,
//           qty: i.quantity,
//           unitPrice: i.price,
//         })) || [],
//     }));
//   }, []);

//   /* ================= CACHE DRAFT ================= */
//   useEffect(() => {
//     localStorage.setItem(
//       DRAFT_KEY,
//       JSON.stringify({
//         customerName,
//         customerEmail,
//         customerPhone,
//         shippingAddress,
//         billingAddress,
//         invoiceData,
//       })
//     );
//   }, [customerName, customerEmail, customerPhone, shippingAddress, billingAddress, invoiceData]);

//   /* ================= LOAD DRAFT ================= */
//   useEffect(() => {
//     if (!order.items) {
//       const cached = localStorage.getItem(DRAFT_KEY);
//       if (cached) {
//         const d = JSON.parse(cached);
//         setCustomerName(d.customerName);
//         setCustomerEmail(d.customerEmail);
//         setCustomerPhone(d.customerPhone);
//         setShippingAddress(d.shippingAddress);
//         setBillingAddress(d.billingAddress);
//         setInvoiceData(d.invoiceData);
//       }
//     }
//   }, []);

//   /* ================= CALCULATIONS ================= */
//   const subtotal = invoiceData.items.reduce(
//     (s, i) => s + Number(i.qty || 0) * Number(i.unitPrice || 0),
//     0
//   );
//   const gst = (subtotal * invoiceData.gstRate) / 100;
//   const total = subtotal + gst;

//   /* ================= ITEMS ================= */
//   const updateItem = (i, field, val) => {
//     const items = [...invoiceData.items];
//     items[i][field] = val;
//     setInvoiceData({ ...invoiceData, items });
//   };

//   const addItem = () =>
//     setInvoiceData({
//       ...invoiceData,
//       items: [...invoiceData.items, { description: "", qty: 1, unitPrice: 0 }],
//     });

//   const removeItem = (i) =>
//     setInvoiceData({
//       ...invoiceData,
//       items: invoiceData.items.filter((_, idx) => idx !== i),
//     });

//   /* ================= SUBMIT ================= */
//   const submit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const res = await fetch("http://localhost:8008/create-invoice", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           customerName,
//           customerEmail,
//           customerPhone,
//           shippingAddress,
//           billingAddress,
//           invoiceData: {
//             ...invoiceData,
//             subtotal,
//             gst,
//             total,
//           },
//         }),
//       });

//       const data = await res.json();
//       if (data.success) {
//         alert("Invoice sent");
//         setPaymentUrl(data.paymentUrl);
//         localStorage.removeItem(DRAFT_KEY);
//       } else alert("Invoice failed");
//     } catch {
//       alert("Server error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= FETCH LIST ================= */
//   useEffect(() => {
//     fetch("https://invoice-14.onrender.com/invoices")
//       .then((r) => r.json())
//       .then((d) => {
//         setInvoices(d.reverse());
//         localStorage.setItem(INVOICE_LIST_KEY, JSON.stringify(d));
//       })
//       .catch(() => {
//         const cached = localStorage.getItem(INVOICE_LIST_KEY);
//         if (cached) setInvoices(JSON.parse(cached));
//       });
//   }, []);

//   /* ================= UI ================= */
//   return (
//     <>
//       <AdminNavbar />

//       <div className="min-h-screen bg-gray-100 p-4">
//         <div className="max-w-6xl mx-auto bg-white rounded shadow p-6">

//           {/* HEADER */}
//           <h1 className="text-2xl font-bold text-black mb-4">
//             Admin Invoice Panel
//           </h1>

//           <div className="flex gap-3 mb-6">
//             <button
//               onClick={() => setTab("create")}
//               className={`px-4 py-2 rounded ${
//                 tab === "create" ? "bg-red-600 text-white" : "bg-gray-200"
//               }`}
//             >
//               Create Invoice
//             </button>
//             <button
//               onClick={() => setTab("list")}
//               className={`px-4 py-2 rounded ${
//                 tab === "list" ? "bg-red-600 text-white" : "bg-gray-200"
//               }`}
//             >
//               Invoice List
//             </button>
//           </div>

//           {/* ================= CREATE ================= */}
//           {tab === "create" && (
//             <form onSubmit={submit} className="space-y-6">

//               <h2 className="text-xl font-semibold">
//                 Create Invoice (Auto-filled)
//               </h2>

//               {/* CUSTOMER */}
//               <div className="grid md:grid-cols-3 gap-4">
//                 <input className="input" placeholder="Name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
//                 <input className="input" placeholder="Email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} />
//                 <input className="input" placeholder="Customer Phone" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
//               </div>

//               {/* META */}
//               <div className="grid md:grid-cols-3 gap-4">
//                 <input className="input bg-gray-100" value={invoiceData.invoiceNumber} readOnly />
//                 <input type="date" className="input" value={invoiceData.date} onChange={e => setInvoiceData({ ...invoiceData, date: e.target.value })} />
//                 <input type="date" className="input" value={invoiceData.dueDate} onChange={e => setInvoiceData({ ...invoiceData, dueDate: e.target.value })} />
//               </div>

//               {/* SHIPPING */}
//               <h3 className="font-semibold">Shipping Address</h3>
//               <div className="grid md:grid-cols-2 gap-3">
//                 {["street","city","province","postalCode","country"].map(f => (
//                   <input key={f} className="input" placeholder={f} value={shippingAddress[f] || ""} onChange={e => setShippingAddress({ ...shippingAddress, [f]: e.target.value })} />
//                 ))}
//               </div>

//               {/* BILLING */}
//               <h3 className="font-semibold">Billing Address</h3>
//               <div className="grid md:grid-cols-2 gap-3">
//                 {["street","city","province","postalCode","country"].map(f => (
//                   <input key={f} className="input" placeholder={f} value={billingAddress[f] || ""} onChange={e => setBillingAddress({ ...billingAddress, [f]: e.target.value })} />
//                 ))}
//               </div>

//               {/* ITEMS */}
//               <h3 className="font-semibold">Items</h3>
//               {invoiceData.items.map((item, i) => (
//                 <div key={i} className="grid md:grid-cols-4 gap-2">
//                   <input className="input" value={item.description} onChange={e => updateItem(i, "description", e.target.value)} />
//                   <input type="number" className="input" value={item.qty} onChange={e => updateItem(i, "qty", e.target.value)} />
//                   <input type="number" className="input" value={item.unitPrice} onChange={e => updateItem(i, "unitPrice", e.target.value)} />
//                   <button type="button" onClick={() => removeItem(i)} className="bg-black text-white rounded">X</button>
//                 </div>
//               ))}

//               <button type="button" onClick={addItem} className="text-red-600">
//                 Add Item
//               </button>

//               <h3 className="text-right font-bold">
//                 Total: ${total.toFixed(2)} {invoiceData.currency}
//               </h3>

//               <button disabled={loading} className="bg-red-600 text-white px-6 py-2 rounded">
//                 {loading ? "Sending..." : "Send Invoice"}
//               </button>

//               {paymentUrl && (
//                 <a href={paymentUrl} target="_blank" rel="noreferrer" className="block text-green-600 mt-3">
//                   Pay Now
//                 </a>
//               )}
//             </form>
//           )}

//           {/* ================= LIST ================= */}
//           {tab === "list" && (
//             <table className="w-full border">
//               <thead className="bg-black text-white">
//                 <tr>
//                   <th className="p-2">Invoice</th>
//                   <th>Email</th>
//                   <th>Total</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {invoices.map((i, idx) => (
//                   <tr key={idx} className="border-t">
//                     <td className="p-2">{i.invoiceNumber}</td>
//                     <td>{i.customerEmail}</td>
//                     <td>${i.total}</td>
//                     <td>{i.paid ? "Paid" : "Pending"}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}

//         </div>
//       </div>
//     </>
//   );
// }

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";

const inputClass =
  "w-full border border-gray-300 rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-red-500";

export default function Invoice() {
  const location = useLocation();
  const order = location.state?.order || {};
  const API = process.env.REACT_APP_API_BASE_URL;
  const DRAFT_KEY = "invoice_draft_cache";
  const INVOICE_LIST_KEY = "admin_invoice_list_cache";

  const [tab, setTab] = useState("create");
  const [loading, setLoading] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [invoices, setInvoices] = useState([]);

  /* CUSTOMER */
  const [customerName, setCustomerName] = useState(order.userName || "");
  const [customerEmail, setCustomerEmail] = useState(order.email || "");
  const [customerPhone, setCustomerPhone] = useState(order.phone || "");

  /* ADDRESSES */
  const [shippingAddress, setShippingAddress] = useState(order.shippingAddress || {});
  const [billingAddress, setBillingAddress] = useState(order.billingAddress || {});

  /* INVOICE */
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "",
    date: new Date().toISOString().slice(0, 10),
    dueDate: "",
    currency: "CAD",
    gstRate: 5,
    items: [],
  });

  /* INIT */
  useEffect(() => {
    setInvoiceData((p) => ({
      ...p,
      invoiceNumber: "INV-" + Math.floor(100000 + Math.random() * 900000),
      items:
        order.items?.map((i) => ({
          description: i.partName,
          qty: i.quantity,
          unitPrice: i.price,
        })) || [],
    }));
  }, []);

  /* CACHE */
  useEffect(() => {
    localStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress,
        billingAddress,
        invoiceData,
      })
    );
  }, [customerName, customerEmail, customerPhone, shippingAddress, billingAddress, invoiceData]);

  /* LOAD CACHE */
  useEffect(() => {
    if (!order.items) {
      const cached = localStorage.getItem(DRAFT_KEY);
      if (cached) {
        const d = JSON.parse(cached);
        setCustomerName(d.customerName);
        setCustomerEmail(d.customerEmail);
        setCustomerPhone(d.customerPhone);
        setShippingAddress(d.shippingAddress);
        setBillingAddress(d.billingAddress);
        setInvoiceData(d.invoiceData);
      }
    }
  }, []);

  /* TOTALS */
  const subtotal = invoiceData.items.reduce(
    (s, i) => s + Number(i.qty || 0) * Number(i.unitPrice || 0),
    0
  );
  const gst = (subtotal * invoiceData.gstRate) / 100;
  const total = subtotal + gst;

  /* ITEMS */
  const updateItem = (i, field, val) => {
    const items = [...invoiceData.items];
    items[i][field] = val;
    setInvoiceData({ ...invoiceData, items });
  };

  const addItem = () =>
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: "", qty: 1, unitPrice: 0 }],
    });

  const removeItem = (i) =>
    setInvoiceData({
      ...invoiceData,
      items: invoiceData.items.filter((_, idx) => idx !== i),
    });

  /* SUBMIT */
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // https://invoice-16.onrender.com
    try {
      const res = await fetch("https://invoice-18.onrender.com/create-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // body: JSON.stringify({
        //   customerName,
        //   customerEmail,
        //   customerPhone,
        //   shippingAddress,
        //   billingAddress,
        //   invoiceData: { ...invoiceData, subtotal, gst, total },
        // }),
        body: JSON.stringify({
          customerEmail,
          customerPhone,
          invoiceData: {
            ...invoiceData,
            customerName,
            shippingAddress,
            billingAddress,
            subtotal,
            gst,
            total,
          },
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Invoice sent");
        setPaymentUrl(data.paymentUrl);
        localStorage.removeItem(DRAFT_KEY);
      } else alert("Invoice failed");
    } catch {
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  /* FETCH LIST */
  useEffect(() => {
    fetch("https://invoice-18.onrender.com/invoices")
      .then((r) => r.json())
      .then((d) => {
        setInvoices(d.reverse());
        localStorage.setItem(INVOICE_LIST_KEY, JSON.stringify(d));
      })
      .catch(() => {
        const cached = localStorage.getItem(INVOICE_LIST_KEY);
        if (cached) setInvoices(JSON.parse(cached));
      });
  }, []);

  return (
    <>
      <AdminNavbar />

      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-6xl mx-auto bg-white rounded shadow p-6">

          <h1 className="text-2xl font-bold mb-4">Admin Invoice Panel</h1>

          <div className="flex gap-3 mb-6">
            <button onClick={() => setTab("create")} className={`px-4 py-2 rounded ${tab === "create" ? "bg-red-600 text-white" : "bg-gray-200"}`}>
              Create Invoice
            </button>
            <button onClick={() => setTab("list")} className={`px-4 py-2 rounded ${tab === "list" ? "bg-red-600 text-white" : "bg-gray-200"}`}>
              Invoice List
            </button>
          </div>

          {tab === "create" && (
            <form onSubmit={submit} className="space-y-6">

              <h2 className="text-xl font-semibold">Create Invoice (Auto-filled)</h2>

              <div className="grid md:grid-cols-3 gap-4">
                <input className={inputClass} placeholder="Name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
                <input className={inputClass} placeholder="Email" value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} />
                <input className={inputClass} placeholder="Customer Phone" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <input className={`${inputClass} bg-gray-100`} value={invoiceData.invoiceNumber} readOnly />
                <input type="date" className={inputClass} value={invoiceData.date} onChange={e => setInvoiceData({ ...invoiceData, date: e.target.value })} />
                <input type="date" className={inputClass} value={invoiceData.dueDate} onChange={e => setInvoiceData({ ...invoiceData, dueDate: e.target.value })} />
              </div>

              <h3 className="font-semibold">Shipping Address</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {["street", "city", "province", "postalCode", "country"].map(f => (
                  <input key={f} className={inputClass} placeholder={f} value={shippingAddress[f] || ""} onChange={e => setShippingAddress({ ...shippingAddress, [f]: e.target.value })} />
                ))}
              </div>

              <h3 className="font-semibold">Billing Address</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {["street", "city", "province", "postalCode", "country"].map(f => (
                  <input key={f} className={inputClass} placeholder={f} value={billingAddress[f] || ""} onChange={e => setBillingAddress({ ...billingAddress, [f]: e.target.value })} />
                ))}
              </div>

              <h3 className="font-semibold">Items</h3>
              {invoiceData.items.map((item, i) => (
                <div key={i} className="grid md:grid-cols-4 gap-2">
                  <input className={inputClass} value={item.description} onChange={e => updateItem(i, "description", e.target.value)} />
                  <input type="number" className={inputClass} value={item.qty} onChange={e => updateItem(i, "qty", e.target.value)} />
                  <input type="number" className={inputClass} value={item.unitPrice} onChange={e => updateItem(i, "unitPrice", e.target.value)} />
                  <button type="button" onClick={() => removeItem(i)} className="bg-black text-white rounded px-3">X</button>
                </div>
              ))}

              <button type="button" onClick={addItem} className="text-red-600 font-semibold">
                + Add Item
              </button>

              <h3 className="text-right font-bold">
                Total: ${total.toFixed(2)} {invoiceData.currency}
              </h3>

              <button disabled={loading} className="bg-red-600 text-white px-6 py-2 rounded">
                {loading ? "Sending..." : "Send Invoice"}
              </button>

              {paymentUrl && (
                <a href={paymentUrl} target="_blank" rel="noreferrer" className="block text-green-600 font-semibold">
                  Pay Now
                </a>
              )}
            </form>
          )}

        </div>
      </div>
    </>
  );
}