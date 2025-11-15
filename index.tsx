import React from "react";
import { PROPERTY LISTING SAMPLE } from "@/constants";
import { PropertyProps } from "@/interfaces";

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[url('/hero-bg.jpg')] bg-cover bg-center h-96 flex flex-col justify-center items-center text-white text-center">
        <h1 className="text-4xl font-bold mb-2">Find your favorite place here!</h1>
        <p className="text-lg">The best prices for over 2 million properties worldwide.</p>
      </section>

     {/* Filters */}
     <section className="flex justify-center my-6 space-x-2">
       {["Top Villa", "Self Checkin", "Luxury", "Pet Friendly"].map((filter) => (
         <button
           key={filter}
           className="px-4 py-2 bg-gray-200 rounded-full hover:bg-blue-500 hover:text-white transition"
         >
           {filter}
         </button>
       ))}
     </section>

     {/* Property Listings */}
     <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
       {PROPERTYLISTINGSAMPLE.map((property: PropertyProps, index: number) => (
         <div
           key={index}
           className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition"
         >
           <img
             src={property.image}
             alt={property.name}
             className="h-48 w-full object-cover"
           />

           <div className="p-4">
             <h2 className="font-bold text-lg">{property.name}</h2>
             <p className="text-gray-600">
               {property.address.city}, {property.address.country}
             </p>

             <p className="text-green-600 font-semibold mt-2">
               ${property.price}/night
             </p>

             <p className="text-yellow-500">⭐ {property.rating}</p>
           </div>
         </div>
       ))}
     </section>
   </div>
 );
};

export default Home;

const Home: React.FC = () => {
  return (
    <div>
      {/* HERO SECTION */}
    <section className="bg-[url('/hero-bg.jpg')] bg-cover bg-center h-96 flex flex-col justify-center items-center text-white text-center">
      <h1 className="text-4xl font-bold mb-2">Find your favorite place here!</h1>
      <p className="text-lg">The best prices for over 2 million properties worldwide.</p>
    </section>

    {/* FILTER SECTION */}
    {/* ... your filter buttons go here ... */}

    {/* PROPERTY LISTING SECTION */}
    {/* ... your property cards go here ... */}
   </div>
 );
};