import Layout from "@/components/layout/Layout"
import About2 from "@/components/sections/About2"
import Callback1 from "@/components/sections/Callback1"
import Counter1 from "@/components/sections/Counter1"
import Services3 from "@/components/sections/Services3"
import Team2 from "@/components/sections/Team2"
import Slider1 from "@/components/sections/Slider1"

export default function Home() {
  return (
    <>
      <Layout headerStyle={1} footerStyle={1}>
        <Slider1 />
        <About2 />
        <Services3 />
        <Counter1 />
        <Team2 />
        <Callback1 />
      </Layout>
    </>
  )
}
