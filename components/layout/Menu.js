import Link from "next/link"

export default function Menu() {
  return (
    <ul className="flex flex-col lg:flex-row gap-6">
      <li>
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>
      </li>
      <li>
        <Link href="#about" className="hover:text-blue-600">
          About Us
        </Link>
      </li>
      <li className="relative group">
        <Link href="#services" className="hover:text-blue-600">
          Services
        </Link>
        <ul className="hidden group-hover:block absolute top-full left-0 bg-white shadow-lg rounded-lg p-4 min-w-[250px]">
          <li className="py-2">
            <Link href="#" className="hover:text-blue-600">
              Tax Planning & Preparation
            </Link>
          </li>
          <li className="py-2">
            <Link href="#" className="hover:text-blue-600">
              Accounting Advisory & Payroll Services
            </Link>
          </li>
          <li className="py-2">
            <Link href="#" className="hover:text-blue-600">
              Business Entity Structuring
            </Link>
          </li>
          <li className="py-2">
            <Link href="#" className="hover:text-blue-600">
              Financial Planning & Advisory
            </Link>
          </li>
          <li className="py-2">
            <Link href="#" className="hover:text-blue-600">
              Management Consulting
            </Link>
          </li>
          <li className="py-2">
            <Link href="#" className="hover:text-blue-600">
              Financial Statement Preparation & Analysis
            </Link>
          </li>
        </ul>
      </li>
      <li>
        <Link href="#resources" className="hover:text-blue-600">
          Resources
        </Link>
      </li>
      <li>
        <Link href="#contact" className="hover:text-blue-600">
          Contact Us
        </Link>
      </li>
    </ul>
  )
}
