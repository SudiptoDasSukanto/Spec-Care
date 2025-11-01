import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQ = () => {
  const faqItems = [
    {
      question: "What is SpecCare?",
      answer: "SpecCare is a comprehensive mobile and web application designed to connect autism specialists with individuals affected by autism and their families. It provides a robust support network, facilitates communication, resource sharing, and easy access to specialized services."
    },
    {
      question: "What features does SpecCare offer?",
      answer: "SpecCare offers event listings, session booking, reviews and ratings, payment system integration, community forum, resource library, messaging system, and an AI chatbot for immediate assistance."
    },
    {
      question: "How can I book a session with a specialist?",
      answer: "You can book sessions with specialists directly through the platform. Simply navigate to the specialist&apos;s profile and use the booking feature to select an available time slot."
    },
    {
      question: "Is the payment system secure?",
      answer: "Yes, SpecCare integrates a secure online payment system for event registrations, session bookings, and other services offered through the platform."
    },
    {
      question: "What kind of resources are available in the library?",
      answer: "The resource library contains a comprehensive collection of articles, videos, and tools related to autism care and support, curated to provide valuable information to our users."
    },
    {
      question: "How does the AI chatbot work?",
      answer: "The AI-powered chatbot is designed to answer basic questions related to autism and SpecCare. It provides immediate assistance and guidance to users, helping them navigate the platform and find relevant information quickly."
    }
  ];

  return (
    <div className="w-full max-w-3xl mx-auto my-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-teal-700">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="w-full">
        {faqItems.map((item, index) => (
          <AccordionItem key={`item-${index + 1}`} value={`item-${index + 1}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent className="ml-4">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}

export default FAQ
