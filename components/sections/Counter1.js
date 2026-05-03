"use client"
import CounterUp from "../elements/CounterUp"

export default function Counter1() {
  return (
    <section className="bg-blue-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold mb-2">
              <CounterUp count={850} />+
            </div>
            <p>Successfully Completed Projects</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">
              <CounterUp count={25} />K
            </div>
            <p>Satisfied 100% Our Clients</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">
              <CounterUp count={120} />+
            </div>
            <p>All Over The World We Are Available</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">
              <CounterUp count={35} />+
            </div>
            <p>Years of Experiences To Run This Company</p>
          </div>
        </div>
      </div>
    </section>
  )
}
