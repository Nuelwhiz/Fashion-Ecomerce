import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
}

const Button = ({
  variant = "primary",
  children,
  className = "",
  ...props
}: ButtonProps) => {
  const variants = {
    primary:
      "bg-brand-charcoal text-brand-ivory shadow-sm hover:bg-[#34312c] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a6b42]",

    secondary:
      "bg-brand-beige text-brand-charcoal hover:bg-[#ddd0bd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a6b42]",

    outline:
      "border border-[#b8aa96] text-brand-charcoal hover:border-brand-charcoal hover:bg-brand-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a6b42]",
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        rounded-full
        font-semibold
        text-sm
        tracking-wide
        transition-all
        duration-300
        hover:-translate-y-0.5
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
