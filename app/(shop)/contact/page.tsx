import ContactHero from "@/components/MYUI/contact/ContactHero";
import ContactCards from "@/components/MYUI/contact/ContactCards";
import FeedbackForm from "@/components/MYUI/contact/FeedbackForm";
import ContactMap from "@/components/MYUI/contact/ContactMap";
import ContactDetails from "@/components/MYUI/contact/ContactDetails";
import ContactCTA from "@/components/MYUI/contact/ContactCTA";

function ContactPage() {
  return (
    <main className="container mx-auto mt-30 px-5 py-12 sm:px-7">
      <ContactHero />
      <ContactCards />
      <FeedbackForm />
      <ContactMap />
      <ContactDetails />
      <ContactCTA />
    </main>
  );
}

export default ContactPage;
