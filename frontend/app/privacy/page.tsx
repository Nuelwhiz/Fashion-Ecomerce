import InfoPage from "@/components/storefront/InfoPage";

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Customer information"
      title="Privacy policy"
      intro="This page outlines the information practices for the Emifex storefront. Replace this starter policy with the business's reviewed legal terms before launch."
      sections={[
        { title: "Information you provide", body: "Checkout and contact forms may collect details needed to respond to an enquiry or prepare an order. In this frontend demo, that information is not sent to a server." },
        { title: "Product preferences", body: "Your cart, catalog edits, and wishlist are stored in this browser for demonstration. They are not shared across devices and can be cleared from the browser storage." },
        { title: "Production setup", body: "Before launch, connect the storefront to a secure backend and publish an approved policy explaining retention, processors, and customer rights." },
      ]}
    />
  );
}
