import AdminShell from "@/components/admin/AdminShell";
import ProductEditor from "@/components/admin/ProductEditor";

export default function NewAdminProductPage() {
  return (
    <AdminShell title="Add product" description="Create a product for the shared storefront catalog.">
      <ProductEditor />
    </AdminShell>
  );
}
