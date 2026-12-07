import React from 'react';

export default function BrandStatement() {
  return (
    <section className="py-24 px-6 w-full flex flex-col items-center">
      <div className="max-w-5xl mx-auto w-full">
        {/* Large Typography Statement */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-center max-w-4xl mx-auto bg-gradient-to-r from-gray-800 via-indigo-500 to-gray-800 bg-clip-text text-transparent">
         We are trusted by businesses for durable food delivery bags and custom tote bag manufacturing solutions.
        </h2>

        {/* Divider Line */}
        <div className="mt-16 border-t border-gray-200 w-full" />
      </div>
    </section>
  );
}
