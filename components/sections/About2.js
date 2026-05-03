export default function About2() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/professional-office-team-meeting.jpg"
              alt="About Motta Financial"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">About Motta Financial</h2>
            <p className="text-lg text-gray-700 mb-4">
              Our role is to be your trusted partner for all of your tax, accounting, and finance needs.
            </p>
            <p className="text-gray-600 mb-6">
              Motta Financial is a full-service CPA firm committed to providing exceptional tax, accounting, and
              advisory services to individuals, businesses, and non-profit organizations. With a team of experienced
              professionals, we combine deep expertise with personalized attention to help our clients achieve their
              financial goals and navigate complex financial landscapes with confidence.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Solutions to empower your success</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Leveraging technology for operational efficiencies</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Industry-focused insights</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">✓</span>
                <span>Strategic financial partnerships</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
