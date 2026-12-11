import InfoPage from "@/components/storefront/InfoPage";

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Store information"
      title="Terms of service"
      intro="These starter terms are for the frontend prototype only. Have the final sales and service terms reviewed before accepting customer orders."
      sections={[
        { title: "Catalog information", body: "Product availability, descriptions, and prices shown in the demo are illustrative and are managed locally in the browser." },
        { title: "Orders and payment", body: "The current frontend does not submit orders or process payments. An order is only confirmed when the production backend and payment provider return a successful confirmation." },
        { title: "Contact", body: "For questions about an order or these terms, use the contact page after the business contact endpoint is connected." },
      ]}
    />
  );
}
