import Container from "../components/layouts/Container";
import Section from "../components/layouts/Section";
import AskLandingSection from "./components/AskHome";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import PetArt from "./components/PetArt";
import PetParent from "./components/PetParent";
import Pricing from "./components/Pricing";
import StepByStep from "./components/StepByStep";

const Home = () => {
    return (
        <Container>
            <Section>
                {/* <AskLandingSection/> */}
                <Hero />
                {/* NEW SECTION */}
                <PetParent/>
                <StepByStep />
                <PetArt/>
                
                {/* END NEW SECTION */}

                <HowItWorks/>
                <Pricing/>

            </Section>
        </Container>
    )
}

export default Home;