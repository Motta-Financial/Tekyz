export default function Team2() {
  const team = [
    {
      name: "Dat Le, CPA",
      position: "Managing Partner",
      image: "/professional-asian-male-cpa.jpg",
    },
    {
      name: "Nick Raccuia, CPA",
      position: "Managing Director of Tax",
      image: "/professional-male-tax-director.jpg",
    },
    {
      name: "Mark Dwyer, CFP®",
      position: "Managing Director of Financial Planning",
      image: "/professional-male-financial-planner.png",
    },
    {
      name: "Matt Pereria",
      position: "Managing Director of Accounting",
      image: "/professional-male-accounting-director.jpg",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Meet Our Professionals</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="mb-4 overflow-hidden rounded-lg">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-gray-600">{member.position}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
