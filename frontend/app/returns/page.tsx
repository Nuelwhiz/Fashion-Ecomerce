import InfoPage from "@/components/storefront/InfoPage";

export default function ReturnsPage() {
  return (
    <InfoPage
      eyebrow="Customer care"
      title="Returns and exchanges"
      intro="This page is a placeholder for the store's return and exchange policy; publish the approved terms before taking live orders."
      sections={[
        { title: "Before requesting a return", body: "Keep your order confirmation and contact the store with the item and reason for your request." },
        { title: "Custom pieces", body: "Custom-made garments may need a separate fitting, alteration, or cancellation policy. Confirm these details with the store before placing an order." },
        { title: "Get in touch", body: "The contact page is available for enquiries. Order submission and return processing will require a connected backend." },
      ]}
    />
  );
}
