import Link from "next/link"

export default function Services3() {
  const services = [
    {
      title: "Tax Planning & Preparation",
      description:
        "We offer expert tax planning and preparation services to help you navigate complex tax regulations and maximize your financial benefits. Our experienced team provides personalized strategies to minimize your tax liability and ensure compliance with the latest laws.",
      icon: "📊",
    },
    {
      title: "Accounting Advisory & Payroll Services",
      description:
        "Our expert team provides reliable accounting and bookkeeping services, strategic financial advisory, and efficient payroll management to help streamline your operations and enhance your financial health.",
      icon: "💼",
    },
    {
      title: "Business Entity Structuring",
      description:
        "LLCs, corporations, and partnerships can be essential tools for maximizing tax savings. We evaluate various options for structuring your business, considering the best type of entity for your operations and the most strategic locations for registration.",
      icon: "🏢",
    },
    {
      title: "Financial Planning & Advisory",
      description:
        "We provide comprehensive financial planning and advisory services tailored to your unique goals and needs. Whether you're planning for retirement, managing investments, or navigating complex financial decisions, our team of experienced advisors is here to guide you.",
      icon: "📈",
    },
    {
      title: "Management Consulting",
      description:
        "We provide expert management consulting services designed to optimize your business operations, enhance performance, and drive growth. Our team of experienced consultants works closely with you to develop customized strategies.",
      icon: "💡",
    },
    {
      title: "Financial Statement Preparation & Analysis",
      description:
        "We offer comprehensive financial statement preparation, compilation, and analysis services to help you gain a clear understanding of your financial health. Our team ensures accurate and timely preparation of financial statements.",
      icon: "📋",
    },
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Comprehensive financial solutions for your success</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <div className="text-5xl">{service.icon}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
                    Read More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
