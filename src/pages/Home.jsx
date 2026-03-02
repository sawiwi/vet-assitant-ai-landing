import Container from "../components/layouts/Container";
import Section from "../components/layouts/Section";
import AskLandingSection from "./components/AskHome";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";

const Home = () => {
    return (
        <Container>
            <Section>
                <AskLandingSection/>
                <Hero />
                <HowItWorks/>
                <Pricing/>

            </Section>
        </Container>
    )
}

export default Home;