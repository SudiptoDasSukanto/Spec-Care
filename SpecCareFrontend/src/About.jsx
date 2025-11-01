import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Teamintro from "./component/TeamIntor";

const About = () => {
  return (
    <div>
      <Card className="w-full max-w-4xl mx-auto mt-5">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">
            About SpecCare
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            SpecCare is a comprehensive mobile and web application designed to
            connect autism specialists with individuals affected by autism,
            including their families. Our platform aims to provide a robust
            support network, facilitate seamless communication, resource
            sharing, and easy access to specialized services, all within a
            centralized and user-friendly interface.
          </p>

          <p className="mb-4">
            Individuals affected by autism and their families often face
            significant challenges in finding and connecting with autism
            specialists and relevant resources. The absence of a centralized
            platform leads to fragmented care, delayed interventions, and
            increased stress for both individuals and caregivers.
          </p>
          <p className="mb-4">
            In Bangladesh, it is estimated that <span className="font-semibold">1 in 94</span> children is diagnosed
            with autism, highlighting a significant need for specialized support
            and resources. Despite this prevalence, there is a lack of
            accessible information and services, contributing to inadequate care
            and support for many families.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">Objectives</h2>
          <ul className="list-disc pl-6 mb-4">
            <li>
              Connect: Establish a network where individuals with autism, their
              families, and autism specialists can connect effectively.
            </li>
            <li>
              Support: Provide a platform for sharing resources, advice, and
              support, featuring an AI-powered chatbot available 24/7 for
              assistance.
            </li>
            <li>
              Access: Facilitate easy access to specialized services and
              interventions tailored to individual needs.
            </li>
            <li>
              Community: Build a strong, supportive community focused on autism
              awareness and assistance.
            </li>
          </ul>
        </CardContent>
      </Card>
      <div className="flex justify-center my-5">
        <Teamintro></Teamintro>
      </div>
    </div>
  );
};

export default About;
