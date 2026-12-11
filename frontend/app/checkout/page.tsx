"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { CheckoutDetails, CheckoutStage } from "@/data/models";
import { useDemoHydration, useEcommerceStore } from "@/store/ecommerce-store";

const initialDetails: CheckoutDetails = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  deliveryMethod: "standard",
  paymentMethod: "demo-card",
};

export default function CheckoutPage() {
  useDemoHydration();
  const router = useRouter();
  const hydrated = useEcommerceStore((store) => store.hasHydrated);
  const items = useEcommerceStore((store) => store.items);
  const users = useEcommerceStore((store) => store.users);
  const userId = useEcommerceStore((store) => store.currentUserId);
  const checkoutDraft = useEcommerceStore((store) => store.checkoutDraft);
  const products = useEcommerceStore((store) => store.products);
  const settings = useEcommerceStore((store) => store.settings);
  const startCheckout = useEcommerceStore((store) => store.startCheckout);
  const updateCheckout = useEcommerceStore((store) => store.updateCheckout);
  const placeOrder = useEcommerceStore((store) => store.placeOrder);
  const [details, setDetails] = useState(initialDetails);
  const [formError, setFormError] = useState("");
  const initialized = useRef(false);

  useEffect(() => {
    if (!hydrated || initialized.current) return;
    initialized.current = true;
    startCheckout();
    const user = users.find((item) => item.id === userId);
    setDetails((current) => ({
      ...current,
      ...checkoutDraft,
      firstName: checkoutDraft.firstName ?? user?.fullName.split(" ")[0] ?? current.firstName,
      lastName: checkoutDraft.lastName ?? user?.fullName.split(" ").slice(1).join(" ") ?? current.lastName,
      email: checkoutDraft.email ?? user?.email ?? current.email,
      phone: checkoutDraft.phone ?? user?.phone ?? current.phone,
      address: checkoutDraft.address ?? user?.addresses.find((address) => address.isDefault)?.street ?? current.address,
      city: checkoutDraft.city ?? user?.addresses.find((address) => address.isDefault)?.city ?? current.city,
      state: checkoutDraft.state ?? user?.addresses.find((address) => address.isDefault)?.state ?? current.state,
    }));
  }, [hydrated, users, userId, checkoutDraft, startCheckout]);

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const regularSubtotal = items.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return total + (product?.price ?? item.price) * item.quantity;
  }, 0);
  const discount = regularSubtotal - subtotal;
  const deliveryFee = details.deliveryMethod === "express" ? settings.expressDeliveryFee : settings.standardDeliveryFee;
  const total = subtotal + deliveryFee;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    const next = {
      ...details,
      [name]: value,
    } as CheckoutDetails;
    setDetails(next);
    const stage: CheckoutStage = name === "address" || name === "city" || name === "state"
      ? "delivery-address"
      : name === "deliveryMethod"
        ? "delivery-method"
        : name === "paymentMethod"
          ? "payment-method"
          : "customer-information";
    updateCheckout(stage, next);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      setFormError("Enter a valid email address.");
      return;
    }
    if (!details.phone.trim() || !details.address.trim() || !details.city.trim() || !details.state.trim()) {
      setFormError("Complete your contact and delivery details.");
      return;
    }
    updateCheckout("confirmation", details);
    const result = placeOrder(details);
    if (result.error) {
      setFormError(result.error);
      return;
    }
    if (result.orderId) router.push(`/order-success/${result.orderId}`);
  };

  if (!hydrated) {
    return <main className="flex min-h-[65vh] items-center justify-center bg-[#faf9f6] text-sm text-zinc-500">Restoring your cart…</main>;
  }
  if (!items.length) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#faf9f6] px-6 text-center">
        <h1 className="text-3xl font-semibold text-[#211a14]">Your cart is empty</h1>
        <p className="mt-3 text-[#756b61]">Add a product before proceeding to checkout.</p>
        <Link href="/shop" className="mt-6 rounded-lg bg-[#211a14] px-6 py-3 text-sm text-white">Continue shopping</Link>
      </main>
    );
  }

  return (
    <main className="min-h-[65vh] bg-[#faf9f6] px-5 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#b08d57]">Emifex · Demo checkout</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#211a14] sm:text-4xl">Checkout</h1>
        <p className="mt-2 text-sm text-[#756b61]">Payment is simulated. No real payment details are collected.</p>
        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
          <section className="space-y-8 rounded-2xl border border-[#e5ddd1] bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">
            <div>
              <h2 className="text-xl font-semibold text-[#211a14]">Contact details</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="First name" name="firstName" value={details.firstName} onChange={handleChange} required />
                <Field label="Last name" name="lastName" value={details.lastName} onChange={handleChange} required />
                <Field label="Email" name="email" type="email" value={details.email} onChange={handleChange} required />
                <Field label="Phone" name="phone" type="tel" value={details.phone} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#211a14]">Delivery address</h2>
              <label className="mt-5 block text-sm font-medium text-zinc-700">Street address
                <textarea required name="address" value={details.address} onChange={handleChange} rows={3} className="mt-2 w-full resize-y rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" />
              </label>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="City" name="city" value={details.city} onChange={handleChange} required />
                <Field label="State" name="state" value={details.state} onChange={handleChange} required />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#211a14]">Delivery method</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Choice name="deliveryMethod" value="standard" checked={details.deliveryMethod === "standard"} onChange={handleChange} label={`Standard · ₦${settings.standardDeliveryFee.toLocaleString()}`} />
                <Choice name="deliveryMethod" value="express" checked={details.deliveryMethod === "express"} onChange={handleChange} label={`Express · ₦${settings.expressDeliveryFee.toLocaleString()}`} />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#211a14]">Payment method</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Choice name="paymentMethod" value="demo-card" checked={details.paymentMethod === "demo-card"} onChange={handleChange} label="Demo card (simulated)" />
                <Choice name="paymentMethod" value="cash-on-delivery" checked={details.paymentMethod === "cash-on-delivery"} onChange={handleChange} label="Cash on delivery" />
              </div>
            </div>
          </section>
          <aside className="h-fit rounded-2xl border border-[#e5ddd1] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#211a14]">Order summary</h2>
            <div className="mt-5 space-y-4">{items.map((item, index) => <div key={`${item.id}-${item.size ?? ""}-${item.color ?? ""}-${index}`} className="flex justify-between gap-3 text-sm"><span>{item.name} × {item.quantity}{item.size ? ` · ${item.size}` : ""}{item.color ? ` · ${item.color}` : ""}</span><span className="whitespace-nowrap">₦{(item.price * item.quantity).toLocaleString()}</span></div>)}</div>
            <div className="my-5 border-t border-zinc-100" />
            <div className="space-y-3 text-sm"><p className="flex justify-between"><span className="text-zinc-500">Subtotal</span><span>₦{regularSubtotal.toLocaleString()}</span></p>{discount > 0 && <p className="flex justify-between text-emerald-700"><span>Product discount</span><span>−₦{discount.toLocaleString()}</span></p>}<p className="flex justify-between"><span className="text-zinc-500">Delivery</span><span>₦{deliveryFee.toLocaleString()}</span></p><p className="flex justify-between border-t border-zinc-100 pt-3 text-base font-semibold"><span>Total</span><span>₦{total.toLocaleString()}</span></p></div>
            <button type="submit" className="mt-6 w-full rounded-lg bg-[#211a14] px-5 py-4 text-sm font-medium uppercase tracking-[0.12em] text-white transition hover:bg-[#b08d57]">Place demo order</button>
            {formError && <p role="alert" className="mt-3 text-sm text-red-700">{formError}</p>}
            <Link href="/cart" className="mt-4 block text-center text-sm text-zinc-500 hover:text-amber-800">Back to cart</Link>
          </aside>
        </form>
      </div>
    </main>
  );
}

function Field({ label, name, value, onChange, type = "text", required = false }: {
  label: string;
  name: keyof CheckoutDetails;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
}) {
  return <label className="block text-sm font-medium text-zinc-700">{label}<input required={required} type={type} name={name} value={value} onChange={onChange} className="mt-2 w-full rounded-md border border-zinc-200 px-3 py-2.5 font-normal outline-none focus:border-amber-700" /></label>;
}

function Choice({ name, value, checked, onChange, label }: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  label: string;
}) {
  return <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm ${checked ? "border-amber-700 bg-amber-50" : "border-zinc-200"}`}><input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="accent-amber-700" />{label}</label>;
}
