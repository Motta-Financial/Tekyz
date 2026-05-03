"use client"
import Link from "next/link"

export default function HeroSlider() {
  return (
    <div className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">We Are Experts In This Field</h1>
          <p className="text-2xl mb-4">"No need to worry, my accountant handles that."</p>
          <p className="text-lg mb-8">
            Our CPAs are among the industry's top professionals, ready to help you, your family, clients, or business
            achieve your financial goals.
          </p>
          <div className="flex gap-4">
            <Link
              href="#contact"
              className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Get Started Now
            </Link>
            <Link
              href="#services"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900"
            >
              Browse All Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
