import React from "react";
import { Link } from "react-router-dom";
import { BRAND } from "@/config/brand";
import BrandLogo from "@/components/BrandLogo";

/**
 * @param {{ icon: import('react').ElementType, title: string, subtitle?: string, footer?: import('react').ReactNode, children?: import('react').ReactNode }} props
 */
export default function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
  return (
    <div className="elqavon-auth-surface relative min-h-screen overflow-hidden bg-[#071426] px-4 py-12">
      <div className="relative mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-md flex-col justify-center">
        <div className="text-center mb-10">
          <Link
            to="/"
            aria-label={`${BRAND.name} home`}
            className="elqavon-brand-lockup mb-6 inline-flex rounded-xl bg-white px-4 py-3 shadow-xl shadow-black/20"
          >
            <BrandLogo eager className="h-auto w-44" />
          </Link>
          <div className="elqavon-auth-icon inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary mb-4">
            <Icon className="w-7 h-7 text-primary-foreground" aria-hidden="true" />
          </div>
          <h1 className="elqavon-auth-title text-3xl font-bold tracking-tight text-white">{title}</h1>
          {subtitle && <p className="mt-2 text-white/60">{subtitle}</p>}
        </div>
        <div className="elqavon-auth-card rounded-3xl border border-white/15 bg-white p-8 shadow-2xl shadow-black/25">
          {children}
        </div>
        {footer && (
          <p className="mt-6 text-center text-sm text-white/60">{footer}</p>
        )}
      </div>
    </div>
  );
}
