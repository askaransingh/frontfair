
// // import React, { useEffect, useRef, useState } from 'react';
// // import {
// //   Search,
// //   Phone, Mail, MapPin, ArrowRight, CheckCircle,
// // } from 'lucide-react';
// // import { Card, CardContent } from '../component/ui/card';
// // import { Button } from '../component/ui/button';
// // import { Input } from '../component/ui/input';
// // import HeroSlider from '../component/HeroSlider';
// // import { heroSlides, stats, categories, howItWorks, features, brands } from '../mock';
// // import { OrbitingCircles } from '../component/ui/orbiting-circles';

// // const Home = () => {
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const statsRef = useRef(null);

// //   // Animate numeric stats once on first view, then keep them static
// //   const isAnimatable = (value) => /^[0-9,]+\+?$/.test(value);
// //   const [animatedStats, setAnimatedStats] = useState(
// //     stats.map((s) => (isAnimatable(s.value) ? '0' : s.value))
// //   );

// //   useEffect(() => {
// //     const node = statsRef.current;
// //     if (!node) return;

// //     const animateValue = (targetValue, index) => {
// //       if (!isAnimatable(targetValue)) {
// //         setAnimatedStats((prev) => {
// //           const next = [...prev];
// //           next[index] = targetValue;
// //           return next;
// //         });
// //         return;
// //       }

// //       const suffix = targetValue.endsWith('+') ? '+' : '';
// //       const targetNum = parseInt(targetValue.replace(/[,+]/g, ''), 10) || 0;
// //       if (targetNum === 0) {
// //         setAnimatedStats((prev) => {
// //           const next = [...prev];
// //           next[index] = targetValue;
// //           return next;
// //         });
// //         return;
// //       }

// //       const duration = 1200;
// //       const start = performance.now();

// //       const step = (now) => {
// //         const progress = Math.min((now - start) / duration, 1);
// //         const current = Math.floor(targetNum * progress);
// //         setAnimatedStats((prev) => {
// //           const next = [...prev];
// //           next[index] = `${current.toLocaleString()}${suffix}`;
// //           return next;
// //         });
// //         if (progress < 1) {
// //           requestAnimationFrame(step);
// //         } else {
// //           setAnimatedStats((prev) => {
// //             const next = [...prev];
// //             next[index] = targetValue;
// //             return next;
// //           });
// //         }
// //       };

// //       requestAnimationFrame(step);
// //     };

// //     const observer = new IntersectionObserver(
// //       (entries, obs) => {
// //         entries.forEach((entry) => {
// //           if (entry.isIntersecting) {
// //             stats.forEach((stat, idx) => animateValue(stat.value, idx));
// //             obs.unobserve(entry.target);
// //           }
// //         });
// //       },
// //       { threshold: 0.3 }
// //     );

// //     observer.observe(node);
// //     return () => observer.disconnect();
// //   }, []);

// //   const handleSearch = (e) => {
// //     e.preventDefault();
// //     console.log('Searching for:', searchQuery);
// //     // Mock search functionality
// //   };

// //   return (
// //     <div className="min-h-screen bg-white">
// //       {/* Hero Slider Section */}
// //       <HeroSlider slides={heroSlides} />

// //       {/* Stats Section */}
// //       <section
// //         ref={statsRef}
// //         className="bg-white py-16 section-animate relative overflow-hidden"
// //         style={{
// //           backgroundImage: `
// //             linear-gradient(to right, rgba(251, 207, 232, 0.1) 1px, transparent 1px),
// //             linear-gradient(to bottom, rgba(251, 207, 232, 0.1) 1px, transparent 1px)
// //           `,
// //           backgroundSize: '40px 40px'
// //         }}
// //       >
// //         {/* Decorative background circles */}
// //         <div className="absolute inset-0 overflow-hidden pointer-events-none">
// //           <div className="absolute top-20 -right-20 w-96 h-96 bg-pink-100 rounded-full opacity-20 blur-3xl"></div>
// //           <div className="absolute bottom-20 -left-20 w-96 h-96 bg-pink-100 rounded-full opacity-20 blur-3xl"></div>
// //         </div>

// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
// //           {/* Header */}
// //           <div className="text-center mb-12">
// //             <p className="text-sm uppercase tracking-wider text-red-600 mb-3 font-semibold">
// //               OUR ACHIEVEMENTS
// //             </p>
// //             <h2 className="text-4xl md:text-5xl font-bold text-gray-900 inline-block relative pb-2">
// //               Making an Impact
// //               <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600"></span>
// //             </h2>
// //           </div>

// //           {/* Stats Cards */}
// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
// //             {stats.map((stat, index) => {
// //               // Icons for each stat
// //               const icons = [
// //                 // Parts Available - Box/Package icon
// //                 <svg key="parts" className="w-6 h-6 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
// //                 </svg>,
// //                 // Top Manufacturers - Building/Factory icon
// //                 <svg key="manufacturers" className="w-6 h-6 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
// //                 </svg>,
// //                 // Happy Customers - Smiley/Users icon
// //                 <svg key="customers" className="w-6 h-6 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                 </svg>,
// //                 // Customer Support - Clock/24/7 icon
// //                 <svg key="support" className="w-6 h-6 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                 </svg>
// //               ];

// //               return (
// //                 <div
// //                   key={stat.id}
// //                   className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 smooth-transform"
// //                   style={{ animationDelay: `${index * 0.1}s` }}
// //                 >
// //                   {/* Icon */}
// //                   <div className="flex items-center gap-3 mb-5">
// //                     <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
// //                       {icons[index]}
// //                     </div>
// //                     <div className="flex-1 h-0.5 bg-red-200"></div>
// //                   </div>

// //                   {/* Number */}
// //                   <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
// //                     {animatedStats[index] ?? stat.value}
// //                   </div>

// //                   {/* Label */}
// //                   <div className="text-gray-600 text-base">{stat.label}</div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Search Section */}
// //       <section className="py-16 bg-black section-animate">
// //         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-8">
// //             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
// //               Find Your Perfect Part
// //             </h2>
// //             <p className="text-lg text-gray-300">
// //               Search by part number, vehicle model, or category
// //             </p>
// //           </div>
// //           <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
// //             <div className="relative flex-1">
// //               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
// //               <Input
// //                 type="text"
// //                 placeholder="Search parts..."
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //                 className="pl-12 py-6 text-lg border-2 bg-white focus:border-red-600 transition-colors"
// //               />
// //             </div>
// //             <Button
// //               type="submit"
// //               className="bg-red-600 hover:bg-red-700 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 w-full sm:w-auto"
// //             >
// //               Search
// //             </Button>
// //           </form>
// //         </div>
// //       </section>

// //       {/* Categories Section */}
// //       <section className="py-20 bg-white section-animate">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-12">
// //             <h2 className="text-4xl font-bold text-gray-900 mb-4">
// //               Shop by Category
// //             </h2>
// //             <p className="text-lg text-gray-600">
// //               Browse our extensive collection of quality parts
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
// //             {categories.map((category, index) => (
// //               <Card
// //                 key={category.id}
// //                 className="group cursor-pointer overflow-hidden border-2 border-gray-200 hover:border-red-600 transition-all duration-150 hover:shadow-md transform hover:-translate-y-0.5 smooth-transform motion-reduce:transition-none motion-reduce:transform-none motion-reduce:shadow-none"
// //               >
// //                 <div className="relative h-48 overflow-hidden">
// //                   <img
// //                     src={category.image}
// //                     alt={category.name}
// //                     loading="lazy"
// //                     className="w-full h-full object-cover transition-transform duration-150 group-hover:scale-102 will-change-transform motion-reduce:transition-none motion-reduce:transform-none"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
// //                   <div className="absolute bottom-4 left-4 right-4">
// //                     <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
// //                     <p className="text-sm text-gray-200">{category.itemCount.toLocaleString()} items</p>
// //                   </div>
// //                 </div>
// //                 <CardContent className="p-6">
// //                   <p className="text-gray-600 mb-4">{category.description}</p>
// //                   <Button
// //                     variant="outline"
// //                     className="w-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors duration-300"
// //                   >
// //                     Browse Category
// //                     <ArrowRight className="ml-2" size={16} />
// //                   </Button>
// //                 </CardContent>
// //               </Card>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* About Our Community Section */}
// //       <section className="py-10 bg-gray-50 section-animate">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
// //             {/* Left Side - Orbiting Circles */}
// //             <div className="relative h-[380px] w-full overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm">
// //               <div className="absolute inset-0 flex items-center justify-center">
// //                 <div className="text-center">
// //                   <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">Core</p>
// //                   <h3 className="text-xl font-bold text-red-500">Deal with Bulls</h3>
// //                 </div>
// //               </div>

// //               <OrbitingCircles radius={140} iconSize={65}>
// //                 <img src={`/images/image-removebg-preview (6).png`} alt="Orbit 1" className="h-full w-full object-contain" />
// //                 <img src={`/images/image-removebg-preview (8).png`} alt="Orbit 2" className="h-full w-full object-contain" />
// //                 <img src={`/images/image-removebg-preview (9).png`} alt="Orbit 3" className="h-full w-full object-contain" />
// //               </OrbitingCircles>
// //               <OrbitingCircles radius={180} reverse iconSize={55}>
// //                 <img src={`/images/image-removebg-preview (10).png`} alt="Orbit 4" className="h-full w-full object-contain" />
// //                 <img src={`/images/image-removebg-preview (11).png`} alt="Orbit 5" className="h-full w-full object-contain" />
// //                 <img src={`/images/image-removebg-preview (6).png`} alt="Orbit 1 duplicate" className="h-full w-full object-contain" />
// //                 <img src={`/images/image-removebg-preview (8).png`} alt="Orbit 2 duplicate" className="h-full w-full object-contain" />
// //               </OrbitingCircles>
// //             </div>

// //             {/* Right Side - Text Content */}
// //             <div className="space-y-6">
// //               <div>
// //                 <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">
// //                   ABOUT OUR COMPANY
// //                 </p>

// //                 <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
// //                   Premium Truck & Tractor Spare Parts –
// //                   <span className="text-red-600">Reliable, Durable, and Always Ready.</span>
// //                 </h2>

// //                 <p className="text-base text-gray-600 leading-relaxed">
// //                   We specialize in providing high-quality spare parts for trucks and tractors across Canada.
// //                   From heavy-duty engine components to precision-built mechanical parts, our products are sourced
// //                   from trusted manufacturers and tested for long-term performance. With a seamless supply chain and
// //                   a modern warehouse facility, we ensure fast delivery, consistent stock availability, and unmatched
// //                   customer support.
// //                 </p>
// //               </div>

// //               <div>
// //                 <h3 className="text-xl font-bold text-gray-900 mb-4">Our Main Focus</h3>
// //                 <div className="space-y-4">

// //                   {/* Community Engagement → Product Reliability */}
// //                   <div className="flex items-start gap-3">
// //                     <div className="flex-shrink-0 w-10 h-10 bg-red-800 rounded-full flex items-center justify-center">
// //                       <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                       </svg>
// //                     </div>
// //                     <div>
// //                       <h4 className="text-lg font-semibold text-gray-900 mb-1">High Product Reliability</h4>
// //                       <p className="text-sm text-gray-600">
// //                         Every spare part is quality-checked to ensure long-lasting durability and compatibility.
// //                       </p>
// //                     </div>
// //                   </div>

// //                   {/* Volunteer Programs → Seamless Warehousing */}
// //                   <div className="flex items-start gap-3">
// //                     <div className="flex-shrink-0 w-10 h-10 bg-red-800 rounded-full flex items-center justify-center">
// //                       <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
// //                       </svg>
// //                     </div>
// //                     <div>
// //                       <h4 className="text-lg font-semibold text-gray-900 mb-1">Seamless Warehouse Management</h4>
// //                       <p className="text-sm text-gray-600">
// //                         Our modern facilities ensure smooth inventory handling and fast dispatch across Canada.
// //                       </p>
// //                     </div>
// //                   </div>

// //                   {/* Inclusive → Customer Support */}
// //                   <div className="flex items-start gap-3">
// //                     <div className="flex-shrink-0 w-10 h-10 bg-red-800 rounded-full flex items-center justify-center">
// //                       <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 16v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3M5 16h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
// //                       </svg>
// //                     </div>
// //                     <div>
// //                       <h4 className="text-lg font-semibold text-gray-900 mb-1">Dedicated Customer Support</h4>
// //                       <p className="text-sm text-gray-600">
// //                         Our experts help you find the right parts quickly, with complete technical guidance.
// //                       </p>
// //                     </div>
// //                   </div>

// //                 </div>
// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* How It Works Section */}
// //       <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white section-animate">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-16">
// //             <h2 className="text-4xl font-bold mb-4">How It Works</h2>
// //             <p className="text-lg text-gray-300">
// //               Finding and ordering parts has never been easier
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
// //             {howItWorks.map((step, index) => (
// //               <div
// //                 key={step.id}
// //                 className="relative group smooth-transform"
// //                 style={{ animationDelay: `${index * 0.15}s` }}
// //               >
// //                 <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-lg border-2 border-gray-700 hover:border-red-600 transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/20 transform hover:-translate-y-2">
// //                   <div className="text-6xl font-bold text-red-600 mb-4 opacity-50">
// //                     {step.step}
// //                   </div>
// //                   <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
// //                   <p className="text-gray-400 leading-relaxed">{step.description}</p>
// //                 </div>
// //                 {index < howItWorks.length - 1 && (
// //                   <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
// //                     <ArrowRight className="text-red-600" size={32} />
// //                   </div>
// //                 )}
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Why Choose Us Section */}
// //       <section className="py-20 bg-white section-animate">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="text-center mb-16">
// //             <h2 className="text-4xl font-bold text-gray-900 mb-4">
// //               Why Choose FairDealTruckParts
// //             </h2>
// //             <p className="text-lg text-gray-600">
// //               Your trusted partner for quality truck and tractor parts in Canada
// //             </p>
// //           </div>

// //           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
// //             {features.map((feature, index) => (
// //               <Card
// //                 key={feature.id}
// //                 className="border-2 border-gray-200 hover:border-red-600 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 smooth-transform"
// //                 style={{ animationDelay: `${index * 0.1}s` }}
// //               >
// //                 <CardContent className="p-6">
// //                   <div className="flex items-start space-x-4">
// //                     <div className="flex-shrink-0">
// //                       <CheckCircle className="text-red-600" size={28} />
// //                     </div>
// //                     <div>
// //                       <h3 className="text-xl font-bold text-gray-900 mb-2">
// //                         {feature.title}
// //                       </h3>
// //                       <p className="text-gray-600 leading-relaxed">
// //                         {feature.description}
// //                       </p>
// //                     </div>
// //                   </div>
// //                 </CardContent>
// //               </Card>
// //             ))}
// //           </div>

// //           {/* Brands Section */}
// //           <div className="bg-gray-50 rounded-2xl p-12">
// //             <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
// //               Trusted Brands We Carry
// //             </h3>
// //             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
// //               {brands.map((brand, index) => (
// //                 <div
// //                   key={index}
// //                   className="bg-white rounded-lg p-6 text-center font-semibold text-gray-800 hover:text-red-600 border-2 border-gray-200 hover:border-red-600 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 cursor-pointer smooth-transform"
// //                 >
// //                   {brand}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       {/* CTA Section */}
// //       <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 text-white section-animate">
// //         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
// //           <h2 className="text-4xl md:text-5xl font-bold mb-6">
// //             Ready to Find Your Parts?
// //           </h2>
// //           <p className="text-xl mb-8 text-red-100">
// //             Start browsing our extensive catalog or contact our experts for assistance
// //           </p>
// //           <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //             <Button
// //               className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
// //             >
// //               Browse Catalog
// //             </Button>
// //             <Button
// //               variant="outline"
// //               className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
// //             >
// //               Contact Support
// //             </Button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Footer */}
// //       <footer className="bg-gray-900 text-gray-300 py-12">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
// //             <div>
// //               <h3 className="text-white text-xl font-bold mb-4">FairDealTruckParts</h3>
// //               <p className="text-sm leading-relaxed">
// //                 Your trusted source for quality truck and tractor spare parts across Canada.
// //               </p>
// //             </div>
// //             <div>
// //               <h4 className="text-white font-semibold mb-4">Quick Links</h4>
// //               <ul className="space-y-2 text-sm">
// //                 <li><a href="/truck-parts" className="hover:text-red-600 transition-colors">Parts for Trucks</a></li>
// //                 <li><a href="/tractor-parts" className="hover:text-red-600 transition-colors">Parts for Tractors</a></li>
// //                 <li><a href="/my-orders" className="hover:text-red-600 transition-colors">My Orders</a></li>
// //                 <li><a href="/" className="hover:text-red-600 transition-colors">About Us</a></li>
// //               </ul>
// //             </div>
// //             <div>
// //               <h4 className="text-white font-semibold mb-4">Support</h4>
// //               <ul className="space-y-2 text-sm">
// //                 <li><a href="/contact" className="hover:text-red-600 transition-colors">Contact Us</a></li>
// //                 <li><a href="/shipping" className="hover:text-red-600 transition-colors">Shipping Info</a></li>
// //                 <li><a href="/returns" className="hover:text-red-600 transition-colors">Returns Policy</a></li>
// //                 <li><a href="/faq" className="hover:text-red-600 transition-colors">FAQ</a></li>
// //               </ul>
// //             </div>
// //             <div>
// //               <h4 className="text-white font-semibold mb-4">Contact</h4>
// //               <ul className="space-y-3 text-sm">
// //                 <li className="flex items-center">
// //                   <Phone className="mr-2 text-red-600" size={16} />
// //                   +1 (888) 123-4567
// //                 </li>
// //                 <li className="flex items-center">
// //                   <Mail className="mr-2 text-red-600" size={16} />
// //                   info@fairdealtruckparts.ca
// //                 </li>
// //                 <li className="flex items-start">
// //                   <MapPin className="mr-2 mt-1 text-red-600 flex-shrink-0" size={16} />
// //                   <span>123 Industrial Ave<br />Toronto, ON M1B 2K3</span>
// //                 </li>
// //               </ul>
// //             </div>
// //           </div>
// //           <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
// //             <p>&copy; 2025 FairDealTruckParts. All rights reserved.</p>
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default Home;

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Phone,
//   Truck,
//   Wrench,
//   User,
//   ShieldCheck,
//   Clock,
//   MapPin,
// } from "lucide-react";
// import { Card, CardContent } from "../component/ui/card";
// import { Button } from "../component/ui/button";
// import HeroSlider from "../component/HeroSlider";
// import {
//   heroSlides,
//   categories,
//   features,
//   brands,
// } from "../mock";

// /* ================= CACHE KEYS ================= */
// const CACHE_KEY = "home_page_cache_v1";

// export default function Home() {
//   const navigate = useNavigate();
//   const [cachedData, setCachedData] = useState(null);

//   /* ================= CACHE LOAD ================= */
//   useEffect(() => {
//     const cached = localStorage.getItem(CACHE_KEY);
//     if (cached) {
//       setCachedData(JSON.parse(cached));
//     } else {
//       const data = { categories, features, brands };
//       localStorage.setItem(CACHE_KEY, JSON.stringify(data));
//       setCachedData(data);
//     }
//   }, []);

//   if (!cachedData) return null;

//   return (
//     <div className="bg-gray-50 text-gray-900">

//       {/* ================= HERO ================= */}
//       <HeroSlider slides={heroSlides} />

//       {/* ================= CATEGORY NAVIGATION ================= */}
//       <section className="py-16 bg-white">
//         <div className="max-w-7xl mx-auto px-4 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-10">
//             Browse by Vehicle Type
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <Card
//               className="cursor-pointer border-2 hover:border-red-600 transition"
//               onClick={() => navigate("/catalog")}
//             >
//               <img
//                 src="/images/truck-generic.jpg"
//                 alt="Truck Parts"
//                 className="h-56 w-full object-cover"
//               />
//               <CardContent className="p-6">
//                 <h3 className="text-2xl font-bold">Truck Parts</h3>
//                 <p className="text-gray-600 mt-2">
//                   Heavy-duty spare parts for all commercial trucks.
//                 </p>
//               </CardContent>
//             </Card>

//             <Card
//               className="cursor-pointer border-2 hover:border-red-600 transition"
//               onClick={() => navigate("/tractor-category")}
//             >
//               <img
//                 src="/images/tractor-generic.jpg"
//                 alt="Tractor Parts"
//                 className="h-56 w-full object-cover"
//               />
//               <CardContent className="p-6">
//                 <h3 className="text-2xl font-bold">Tractor Parts</h3>
//                 <p className="text-gray-600 mt-2">
//                   Durable agricultural and tractor spare parts.
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* ================= FEATURES ================= */}
//       <section className="py-20 bg-black text-white">
//         <div className="max-w-7xl mx-auto px-4">
//           <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
//             Why Choose FairDealTruckParts
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {cachedData.features.map((f) => (
//               <Card key={f.id} className="bg-gray-900 border-gray-800">
//                 <CardContent className="p-6">
//                   <ShieldCheck className="text-red-600 mb-4" size={32} />
//                   <h3 className="text-xl font-bold mb-2">{f.title}</h3>
//                   <p className="text-gray-400">{f.description}</p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= DELIVERY SYSTEM ================= */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
//           <img
//             src="/images/delivery-generic.jpg"
//             alt="Delivery System"
//             className="rounded-lg shadow"
//           />
//           <div>
//             <h2 className="text-3xl font-bold mb-4">Fast & Reliable Delivery</h2>
//             <p className="text-gray-600 mb-4">
//               Our advanced logistics system ensures your parts are delivered
//               quickly and safely across Canada.
//             </p>
//             <ul className="space-y-3 text-gray-700">
//               <li className="flex gap-2">
//                 <Truck className="text-red-600" /> Real-time order tracking
//               </li>
//               <li className="flex gap-2">
//                 <Clock className="text-red-600" /> Fast dispatch from warehouse
//               </li>
//               <li className="flex gap-2">
//                 <MapPin className="text-red-600" /> Nationwide coverage
//               </li>
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* ================= MECHANIC SYSTEM ================= */}
//       <section className="py-20 bg-gray-100">
//         <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
//           <div>
//             <h2 className="text-3xl font-bold mb-4">Mechanic Support System</h2>
//             <p className="text-gray-600 mb-4">
//               Mechanics can register and access correct-fit parts, technical
//               details, and fast ordering.
//             </p>
//             <ul className="space-y-3 text-gray-700">
//               <li className="flex gap-2">
//                 <Wrench className="text-red-600" /> Verified mechanic accounts
//               </li>
//               <li className="flex gap-2">
//                 <ShieldCheck className="text-red-600" /> Correct part matching
//               </li>
//               <li className="flex gap-2">
//                 <Clock className="text-red-600" /> Priority service support
//               </li>
//             </ul>
//           </div>
//           <img
//             src="/images/mechanic-generic.jpg"
//             alt="Mechanic System"
//             className="rounded-lg shadow"
//           />
//         </div>
//       </section>

//       {/* ================= NORMAL USER SYSTEM ================= */}
//       <section className="py-20 bg-white">
//         <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
//           <img
//             src="/images/user-generic.jpg"
//             alt="User System"
//             className="rounded-lg shadow"
//           />
//           <div>
//             <h2 className="text-3xl font-bold mb-4">Easy User Experience</h2>
//             <p className="text-gray-600 mb-4">
//               Normal users can easily browse, add to cart, checkout, and track
//               orders.
//             </p>
//             <ul className="space-y-3 text-gray-700">
//               <li className="flex gap-2">
//                 <User className="text-red-600" /> Simple login & signup
//               </li>
//               <li className="flex gap-2">
//                 <ShieldCheck className="text-red-600" /> Secure payments
//               </li>
//               <li className="flex gap-2">
//                 <Clock className="text-red-600" /> Order history & tracking
//               </li>
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* ================= BRANDS ================= */}
//       <section className="py-16 bg-gray-100">
//         <div className="max-w-7xl mx-auto px-4">
//           <h3 className="text-3xl font-bold text-center mb-10">
//             Trusted Brands (No Visible Logos)
//           </h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
//             {cachedData.brands.map((b, i) => (
//               <div
//                 key={i}
//                 className="bg-white border text-center py-4 rounded font-semibold hover:border-red-600 transition"
//               >
//                 {b}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= CONTACT ================= */}
//       <section className="py-20 bg-black text-white text-center">
//         <h2 className="text-4xl font-bold mb-4">Need Help?</h2>
//         <p className="text-gray-300 mb-6">
//           Talk directly to our spare-parts experts
//         </p>
//         <a
//           href="tel:+919876543210"
//           className="inline-flex items-center gap-2 bg-red-600 px-8 py-4 rounded text-lg font-semibold hover:bg-red-700 transition"
//         >
//           <Phone /> +91 98765 43210
//         </a>
//       </section>

//       {/* ================= FOOTER ================= */}
//       <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
//         © 2025 FairDealTruckParts. All rights reserved.
//       </footer>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, Wrench, User, PhoneCall, ArrowRight } from "lucide-react";
import HeroSlider from "../component/HeroSlider";

/* ================= CACHE KEYS ================= */
const HOME_CACHE_KEY = "home_page_cache_v1";

/* ================= STATIC DATA ================= */
const heroSlidesData = [
  {
    image: "https://img.freepik.com/premium-photo/closeup-black-truck-isolated-dark-background-banner_110488-4193.jpg",
    title: "Reliable Truck & Tractor Parts",
    subtitle: "High-quality spare parts delivered across Canada",
  },
  {
    image: "https://img.pikbest.com/wp/202347/pickup-truck-sleek-black-against-a-dark-background-digitally-rendered_9756711.jpg!w700wp",
    title: "Built for Heavy Duty",
    subtitle: "Durable parts for trucks & tractors",
  },
];

const categoriesData = [
  {
    title: "Truck Parts",
    image: "https://img.freepik.com/premium-photo/silhouette-truck-american-dark-red-color_62972-44402.jpg?semt=ais_hybrid&w=740&q=80",
    route: "/catalog",
    description: "Premium spare parts for all heavy-duty trucks",
  },
  {
    title: "Tractor Parts",
    image: "https://www.shutterstock.com/image-photo/tractor-orange-led-magnetic-beacon-260nw-2629596971.jpg",
    route: "/tractor-category",
    description: "Reliable tractor spare parts for agriculture & industry",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [homeData, setHomeData] = useState(null);

  /* ================= LOAD FROM CACHE ================= */
  useEffect(() => {
    const cached = localStorage.getItem(HOME_CACHE_KEY);
    if (cached) {
      setHomeData(JSON.parse(cached));
    } else {
      const data = {
        heroSlides: heroSlidesData,
        categories: categoriesData,
      };
      localStorage.setItem(HOME_CACHE_KEY, JSON.stringify(data));
      setHomeData(data);
    }
  }, []);

  if (!homeData) return null;

  return (
    <div className="bg-gray-100 text-gray-900">

      {/* ================= HERO ================= */}
      <HeroSlider slides={homeData.heroSlides} />

      {/* ================= CATEGORIES ================= */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            Shop by Category
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {homeData.categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => navigate(cat.route)}
                className="cursor-pointer rounded-xl overflow-hidden shadow-lg border hover:border-red-600 transition"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-64 w-full object-cover"
                />
                <div className="p-6 bg-white">
                  <h3 className="text-2xl font-semibold mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{cat.description}</p>
                  <span className="inline-flex items-center text-red-600 font-semibold">
                    Browse <ArrowRight className="ml-2" size={18} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
            How Our Platform Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* USER SYSTEM */}
            <div className="bg-white p-8 rounded-xl shadow border">
              <User className="text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-3">
                Normal User System
              </h3>
              <p className="text-gray-600">
                Users can browse truck and tractor parts, add items to cart,
                place secure orders, track purchases, and manage delivery
                addresses easily from their account.
              </p>
            </div>

            {/* MECHANIC SYSTEM */}
            <div className="bg-white p-8 rounded-xl shadow border">
              <Wrench className="text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-3">
                Mechanic Support System
              </h3>
              <p className="text-gray-600">
                Mechanics can quickly search compatible parts, verify OEM
                numbers, and assist customers in selecting the right spare
                parts for long-term vehicle performance.
              </p>
            </div>

            {/* DELIVERY SYSTEM */}
            <div className="bg-white p-8 rounded-xl shadow border">
              <Truck className="text-red-600 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-3">
                Fast & Reliable Delivery
              </h3>
              <p className="text-gray-600">
                Orders are processed through our warehouse network and shipped
                quickly across Canada with proper packaging and real-time order
                updates.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src="https://img.pikbest.com/wp/202348/robust-3d-render-of-a-black-truck_9773284.jpg!w700wp"
            alt="warehouse"
            className="rounded-xl shadow-lg"
          />

          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why FairDealTruckParts?
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We specialize in high-quality truck and tractor spare parts.
              Every product is carefully sourced, quality-checked, and stored
              in our modern warehouse facilities to ensure durability and
              compatibility. We do not sell engine parts, focusing only on
              reliable mechanical and structural components.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      {/* <section className="py-16 bg-red-600 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Help Finding the Right Part?
          </h2>
          <p className="text-lg mb-6">
            Our experts are ready to assist you
          </p>

          <a
            href="tel:+919876543210"
            className="inline-flex items-center bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            <PhoneCall className="mr-2" />
            +91 98765 43210
          </a>
        </div>
      </section> */}

      {/* ================= FOOTER ================= */}
      {/* <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        © 2025 FairDealTruckParts. All rights reserved.
      </footer> */}
    </div>
  );
}