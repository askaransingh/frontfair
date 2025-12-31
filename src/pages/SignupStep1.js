

// // // // // import React, { useState } from "react";
// // // // // import { useNavigate } from "react-router-dom";
// // // // // import "./Signup.css";

// // // // // function SignupStep1() {
// // // // //   const [form, setForm] = useState({ name: "", email: "", password: "" });
// // // // //   const navigate = useNavigate();

// // // // //   const handleNext = (e) => {
// // // // //     e.preventDefault();

// // // // //     // simple client-side validation
// // // // //     if (!form.name.trim() || !form.email.trim() || !form.password) {
// // // // //       return alert("Please fill name, email and password.");
// // // // //     }

// // // // //     // Save basic info **only** temporarily — don't sign up yet
// // // // //     localStorage.setItem("signupStep1", JSON.stringify(form));

// // // // //     // Go to step 2
// // // // //     navigate("/SignupStep2");
// // // // //   };

// // // // //   return (
// // // // //     <div className="signup-container">
// // // // //       <h2>Create Your Account</h2>

// // // // //       <form onSubmit={handleNext}>
// // // // //         <input
// // // // //           type="text"
// // // // //           placeholder="Full Name"
// // // // //           required
// // // // //           value={form.name}
// // // // //           onChange={(e) => setForm({ ...form, name: e.target.value })}
// // // // //         />
// // // // //         <input
// // // // //           type="email"
// // // // //           placeholder="Email"
// // // // //           required
// // // // //           value={form.email}
// // // // //           onChange={(e) => setForm({ ...form, email: e.target.value })}
// // // // //         />
// // // // //         <input
// // // // //           type="password"
// // // // //           placeholder="Password"
// // // // //           required
// // // // //           value={form.password}
// // // // //           onChange={(e) => setForm({ ...form, password: e.target.value })}
// // // // //         />

// // // // //         <button type="submit">Next</button>
// // // // //       </form>

// // // // //       <div className="driver-section">
// // // // //         <h3>Are you a Driver?</h3>

// // // // //         <button
// // // // //           className="driver-btn"
// // // // //           onClick={() => navigate("/DriverSignup")}
// // // // //         >
// // // // //           Sign up as Driver
// // // // //         </button>

// // // // //         {/* <button
// // // // //           className="driver-btn outline"
// // // // //           onClick={() => navigate("/driver/login")}
// // // // //         >
// // // // //           Login as Driver
// // // // //         </button> */}
// // // // //       </div>

// // // // //       <div className="already-account">
// // // // //         <p>Already have an account?</p>
// // // // //         <button className="login-btn" onClick={() => navigate("/login")}>
// // // // //           Login
// // // // //         </button>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default SignupStep1;

// // // // import React, { useState } from "react";
// // // // import { useNavigate } from "react-router-dom";

// // // // function SignupStep1() {
// // // //   const [form, setForm] = useState({ name: "", email: "", password: "" });
// // // //   const navigate = useNavigate();

// // // //   const handleNext = (e) => {
// // // //     e.preventDefault();

// // // //     if (!form.name.trim() || !form.email.trim() || !form.password) {
// // // //       return alert("Please fill name, email and password.");
// // // //     }

// // // //     localStorage.setItem("signupStep1", JSON.stringify(form));
// // // //     navigate("/SignupStep2");
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // // //       {/* Card */}
// // // //       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">
// // // //         {/* Title */}
// // // //         <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
// // // //           Create Your Account
// // // //         </h2>

// // // //         {/* Form */}
// // // //         <form onSubmit={handleNext} className="space-y-4">
// // // //           <input
// // // //             type="text"
// // // //             placeholder="Full Name"
// // // //             value={form.name}
// // // //             onChange={(e) => setForm({ ...form, name: e.target.value })}
// // // //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// // // //           />

// // // //           <input
// // // //             type="email"
// // // //             placeholder="Email Address"
// // // //             value={form.email}
// // // //             onChange={(e) => setForm({ ...form, email: e.target.value })}
// // // //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// // // //           />

// // // //           <input
// // // //             type="password"
// // // //             placeholder="Password"
// // // //             value={form.password}
// // // //             onChange={(e) => setForm({ ...form, password: e.target.value })}
// // // //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// // // //           />

// // // //           <button
// // // //             type="submit"
// // // //             className="w-full bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700 transition"
// // // //           >
// // // //             Next
// // // //           </button>
// // // //         </form>

// // // //         {/* Driver Section */}
// // // //         <div className="mt-6 border-t pt-4">
// // // //           <h3 className="text-center font-semibold text-gray-700 mb-3">
// // // //             Are you a Driver?
// // // //           </h3>

// // // //           <button
// // // //             onClick={() => navigate("/DriverSignup")}
// // // //             className="w-full border border-red-600 text-red-600 py-2 rounded hover:bg-red-50 transition"
// // // //           >
// // // //             Sign up as Driver
// // // //           </button>
// // // //         </div>

// // // //         {/* Login */}
// // // //         <div className="mt-6 text-center">
// // // //           <p className="text-gray-600 text-sm">Already have an account?</p>
// // // //           <button
// // // //             onClick={() => navigate("/login")}
// // // //             className="text-red-600 font-semibold hover:underline mt-1"
// // // //           >
// // // //             Login
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default SignupStep1;

// // // import React, { useState } from "react";
// // // import { useNavigate } from "react-router-dom";

// // // function SignupStep1() {
// // //   const [form, setForm] = useState({ name: "", email: "", password: "" });
// // //   const navigate = useNavigate();

// // //   const handleNext = (e) => {
// // //     e.preventDefault();

// // //     if (!form.name.trim() || !form.email.trim() || !form.password) {
// // //       return alert("Please fill name, email and password.");
// // //     }

// // //     localStorage.setItem("signupStep1", JSON.stringify(form));
// // //     navigate("/SignupStep2");
// // //   };

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// // //       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">
// // //         {/* Title */}
// // //         <h2 className="text-2xl font-bold text-center text-black mb-2">
// // //           Create Your Account
// // //         </h2>
// // //         <p className="text-center text-gray-500 mb-6">
// // //           Step 1 of 2
// // //         </p>

// // //         {/* Form */}
// // //         <form onSubmit={handleNext} className="space-y-4">
// // //           <input
// // //             type="text"
// // //             placeholder="Full Name"
// // //             value={form.name}
// // //             onChange={(e) => setForm({ ...form, name: e.target.value })}
// // //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// // //           />

// // //           <input
// // //             type="email"
// // //             placeholder="Email Address"
// // //             value={form.email}
// // //             onChange={(e) => setForm({ ...form, email: e.target.value })}
// // //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// // //           />

// // //           <input
// // //             type="password"
// // //             placeholder="Password"
// // //             value={form.password}
// // //             onChange={(e) => setForm({ ...form, password: e.target.value })}
// // //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// // //           />

// // //           <button
// // //             type="submit"
// // //             className="w-full bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700 transition"
// // //           >
// // //             Next
// // //           </button>
// // //         </form>

// // //         {/* Driver Section */}
// // //         <div className="mt-6 border-t pt-4 text-center">
// // //           <h3 className="text-gray-700 font-semibold mb-2">
// // //             Are you a Driver?
// // //           </h3>
// // //           <button
// // //             onClick={() => navigate("/DriverSignup")}
// // //             className="w-full border border-red-600 text-red-600 py-2 rounded hover:bg-red-50 transition"
// // //           >
// // //             Sign up as Driver
// // //           </button>
// // //         </div>

// // //         {/* Login */}
// // //         <div className="mt-6 text-center">
// // //           <p className="text-gray-600 text-sm mb-2">
// // //             Already have an account?
// // //           </p>
// // //           <button
// // //             onClick={() => navigate("/login")}
// // //             className="text-black font-semibold hover:text-red-600 transition"
// // //           >
// // //             Login
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default SignupStep1;

// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // function SignupStep1() {
// //   const [form, setForm] = useState({ name: "", email: "", password: "" });
// //   const navigate = useNavigate();

// //   const handleNext = (e) => {
// //     e.preventDefault();

// //     if (!form.name.trim() || !form.email.trim() || !form.password) {
// //       return alert("Please fill name, email and password.");
// //     }

// //     localStorage.setItem("signupStep1", JSON.stringify(form));
// //     navigate("/SignupStep2");
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
// //       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">
// //         {/* Title */}
// //         <h2 className="text-2xl font-bold text-center text-black mb-2">
// //           Create Your Account
// //         </h2>
// //         <p className="text-center text-gray-500 mb-6">
// //           Step 1 of 2
// //         </p>

// //         {/* Form */}
// //         <form onSubmit={handleNext} className="space-y-4">
// //           <input
// //             type="text"
// //             placeholder="Full Name"
// //             value={form.name}
// //             onChange={(e) => setForm({ ...form, name: e.target.value })}
// //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// //           />

// //           <input
// //             type="email"
// //             placeholder="Email Address"
// //             value={form.email}
// //             onChange={(e) => setForm({ ...form, email: e.target.value })}
// //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// //           />

// //           <input
// //             type="password"
// //             placeholder="Password"
// //             value={form.password}
// //             onChange={(e) => setForm({ ...form, password: e.target.value })}
// //             className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
// //           />

// //           <button
// //             type="submit"
// //             className="w-full bg-red-600 text-white py-3 rounded font-semibold hover:bg-red-700 transition"
// //           >
// //             Next
// //           </button>
// //         </form>

// //         {/* Driver Section */}
// //         <div className="mt-6 border-t pt-4 text-center">
// //           <h3 className="text-gray-700 font-semibold mb-2">
// //             Are you a Driver?
// //           </h3>
// //           <button
// //             onClick={() => navigate("/DriverSignup")}
// //             className="w-full border border-red-600 text-red-600 py-2 rounded hover:bg-red-50 transition"
// //           >
// //             Sign up as Driver
// //           </button>
// //         </div>

// //         {/* Login */}
// //         <div className="mt-6 text-center">
// //           <p className="text-gray-600 text-sm mb-2">
// //             Already have an account?
// //           </p>
// //           <button
// //             onClick={() => navigate("/login")}
// //             className="text-black font-semibold hover:text-red-600 transition"
// //           >
// //             Login
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default SignupStep1;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function SignupStep1() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const navigate = useNavigate();

//   const handleNext = (e) => {
//     e.preventDefault();
//     if (!form.name.trim() || !form.email.trim() || !form.password) {
//       return alert("Please fill name, email and password.");
//     }
//     localStorage.setItem("signupStep1", JSON.stringify(form));
//     navigate("/SignupStep2");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
//       <div className="w-full max-w-md bg-black rounded-xl shadow-xl p-6 sm:p-8">
//         {/* Title */}
//         <h2 className="text-2xl font-bold text-center text-red-600 mb-2">
//           Create Your Account
//         </h2>
//         <p className="text-center text-gray-400 mb-6">
//           Step 1 of 2
//         </p>

//         {/* Form */}
//         <form onSubmit={handleNext} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             className="w-full p-3 bg-gray-800 text-gray-200 border border-gray-700 rounded
//                        focus:outline-none focus:border-red-600"
//           />

//           <input
//             type="email"
//             placeholder="Email Address"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             className="w-full p-3 bg-gray-800 text-gray-200 border border-gray-700 rounded
//                        focus:outline-none focus:border-red-600"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             className="w-full p-3 bg-gray-800 text-gray-200 border border-gray-700 rounded
//                        focus:outline-none focus:border-red-600"
//           />

//           <button
//             type="submit"
//             className="w-full bg-red-600 text-black py-3 rounded font-semibold
//                        hover:bg-red-700 transition"
//           >
//             Next
//           </button>
//         </form>

//         {/* Driver Section */}
//         <div className="mt-6 border-t border-gray-700 pt-4 text-center">
//           <h3 className="text-gray-300 font-semibold mb-2">
//             Are you a Driver?
//           </h3>
//           <button
//             onClick={() => navigate("/DriverSignup")}
//             className="w-full border border-red-600 text-red-600 py-2 rounded
//                        hover:bg-gray-900 transition"
//           >
//             Sign up as Driver
//           </button>
//         </div>

//         {/* Login */}
//         <div className="mt-6 text-center">
//           <p className="text-gray-400 text-sm mb-2">
//             Already have an account?
//           </p>
//           <button
//             onClick={() => navigate("/login")}
//             className="text-red-600 font-semibold hover:text-red-500 transition"
//           >
//             Login
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default SignupStep1;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupStep1() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
   const API = process.env.REACT_APP_API_BASE_URL;
  const handleNext = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      alert("Please fill name, email and password.");
      return;
    }
    localStorage.setItem("signupStep1", JSON.stringify(form));
    navigate("/SignupStep2");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white border border-gray-300 rounded-md p-6">

        {/* Header */}
        <h2 className="text-xl font-semibold text-black mb-1">
          Create account
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Step 1 of 2
        </p>

        {/* Form */}
        <form onSubmit={handleNext} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Full name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-sm
                         focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-sm
                         focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-sm
                         focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-sm
                         focus:outline-none focus:border-black"
            />
          </div>

          <button
            type="submit"
            style={{ backgroundColor: "black" }}
            className="w-full text-white py-2 rounded-sm hover:bg-gray-800 transition"
          >
            Continue
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 border-t border-gray-300"></div>

        {/* Driver */}
        <button
          onClick={() => navigate("/DriverSignup")}
          className="w-full py-2 border border-gray-400 text-black rounded-sm
                     hover:bg-gray-100 transition"
        >
          Sign up as Driver
        </button>

        {/* Login */}
        <p className="text-sm text-gray-600 text-center mt-6">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-red-600 hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignupStep1;