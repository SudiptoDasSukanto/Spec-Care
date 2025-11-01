import FAQ from "./component/Home/FAQ";
import HeroSection from "./component/Home/HeroSections";
import NewsLetter from "./component/Home/NewsLetter";
import Testimonial from "./component/Home/Testimonial";
import WhatOffer from "./component/Home/WhatOffer";

const HomeContent = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <WhatOffer></WhatOffer>
            <Testimonial></Testimonial>
            <FAQ></FAQ>
            <NewsLetter></NewsLetter>
        </div>
    );
};

export default HomeContent;