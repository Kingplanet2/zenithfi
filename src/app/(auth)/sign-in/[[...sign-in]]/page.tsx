import { SignIn } from "@clerk/nextjs";
import { Zap } from "lucide-react";
import Link from "next/link";
import ParticleBackground from "@/components/landing/ParticleBackground";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <ParticleBackground />
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md px-4 py-12">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center justify-center gap-2 mb-8 group"
        >
          <div className="relative w-9 h-9 flex items-center justify-center">
            <div className="absolute inset-0 bg-gold rounded-xl opacity-20 group-hover:opacity-40 transition-opacity duration-200" />
            <Zap
              className="w-5 h-5 text-gold relative z-10"
              fill="currentColor"
            />
          </div>
          <span className="font-heading font-bold text-2xl tracking-tight">
            Crypto<span className="text-gold">Vault</span>
          </span>
        </Link>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted text-sm">
            Sign in to access your investment dashboard
          </p>
        </div>

        {/* Clerk Sign In — styled via appearance prop */}
        <SignIn
          appearance={{
            layout: {
              logoPlacement: "none",
              socialButtonsPlacement: "bottom",
              socialButtonsVariant: "iconButton",
            },
            variables: {
              colorPrimary: "#F0B90B",
              colorBackground: "#1A2744",
              colorText: "#FFFFFF",
              colorTextSecondary: "#848E9C",
              colorInputBackground: "#0A0F1E",
              colorInputText: "#FFFFFF",
              colorDanger: "#F6465D",
              borderRadius: "0.75rem",
              fontFamily: "Inter, sans-serif",
            },
            elements: {
              // Root card
              rootBox: "w-full",
              card: "bg-navy-card border border-white/10 shadow-card rounded-2xl p-6 w-full",

              // Header
              headerTitle: "hidden",
              headerSubtitle: "hidden",

              // Form fields
              formFieldLabel:
                "text-muted text-xs font-medium tracking-wide uppercase mb-1",
              formFieldInput:
                "bg-navy border border-white/10 text-white placeholder:text-muted/50 rounded-xl px-4 py-3 text-sm focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-200 w-full",
              formFieldInputShowPasswordButton: "text-muted hover:text-white",

              // Buttons
              formButtonPrimary:
                "bg-gold hover:bg-gold-light text-navy font-semibold rounded-full py-3 text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] w-full mt-2",
              socialButtonsBlockButton:
                "border border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl py-3 text-sm transition-all duration-200",
              socialButtonsBlockButtonText: "text-white font-medium",

              // Links
              footerActionLink: "text-gold hover:text-gold-light font-medium",
              identityPreviewEditButton: "text-gold hover:text-gold-light",

              // Divider
              dividerLine: "bg-white/10",
              dividerText: "text-muted text-xs",

              // Footer
              footer:
                "bg-transparent border-t border-white/5 mt-4 pt-4",
              footerActionText: "text-muted text-sm",

              // Error
              formFieldErrorText: "text-danger text-xs mt-1",
              alertText: "text-sm",
              alert: "rounded-xl border border-danger/30 bg-danger/10 text-danger",

              // Internal card sections
              main: "gap-4",
              form: "gap-4",
            },
          }}
        />

        {/* Back to home */}
        <p className="text-center text-muted text-xs mt-6">
          <Link href="/" className="hover:text-white transition-colors">
            ← Back to CryptoVault
          </Link>
        </p>
      </div>
    </div>
  );
}