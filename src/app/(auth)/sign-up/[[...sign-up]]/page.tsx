import { SignUp } from "@clerk/nextjs";
import { Zap, CheckCircle } from "lucide-react";
import Link from "next/link";
import ParticleBackground from "@/components/landing/ParticleBackground";

const perks = [
  "Access to 5 institutional-grade packages",
  "Live on-chain balance tracking",
  "BTC & USDT TRC20 support",
  "Real-time ROI dashboard",
];

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-navy flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <ParticleBackground />
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — value proposition */}
          <div className="hidden lg:block">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 mb-12 group w-fit">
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

            <h2 className="font-heading text-4xl font-bold leading-tight mb-4">
              Start Growing Your{" "}
              <span className="text-gradient-gold">Crypto Wealth</span> Today
            </h2>
            <p className="text-muted text-base leading-relaxed mb-8">
              Join thousands of investors already earning consistent returns
              through our institutional-grade crypto investment strategies.
            </p>

            {/* Perks list */}
            <div className="flex flex-col gap-4">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3.5 h-3.5 text-success" />
                  </div>
                  <span className="text-sm text-white/80">{perk}</span>
                </div>
              ))}
            </div>

            {/* Social proof */}
            <div className="mt-10 p-5 rounded-2xl border border-white/10 bg-white/5">
              <div className="flex items-center gap-3 mb-3">
                {/* Avatar stack */}
                <div className="flex -space-x-2">
                  {["#F0B90B", "#0ECB81", "#3B82F6", "#F6465D"].map(
                    (color, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-navy-card flex items-center justify-center text-xs font-bold"
                        style={{ backgroundColor: color + "30", color }}
                      >
                        {["J", "S", "D", "A"][i]}
                      </div>
                    )
                  )}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">
                    12,400+ investors
                  </p>
                  <p className="text-muted text-xs">
                    across 40+ countries
                  </p>
                </div>
              </div>
              <p className="text-muted text-xs italic">
                "CryptoVault gave me access to strategies I never thought were
                available to retail investors."
              </p>
              <p className="text-gold text-xs font-medium mt-1">
                — James K., Premium investor since 2022
              </p>
            </div>
          </div>

          {/* Right — Sign up form */}
          <div>
            {/* Mobile logo */}
            <Link
              href="/"
              className="flex lg:hidden items-center justify-center gap-2 mb-8 group"
            >
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-gold rounded-xl opacity-20" />
                <Zap
                  className="w-5 h-5 text-gold relative z-10"
                  fill="currentColor"
                />
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight">
                Crypto<span className="text-gold">Vault</span>
              </span>
            </Link>

            <div className="text-center lg:text-left mb-8">
              <h1 className="font-heading text-3xl font-bold mb-2">
                Create Your Account
              </h1>
              <p className="text-muted text-sm">
                Free to join. Start investing in minutes.
              </p>
            </div>

            <SignUp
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
                  rootBox: "w-full",
                  card: "bg-navy-card border border-white/10 shadow-card rounded-2xl p-6 w-full",
                  headerTitle: "hidden",
                  headerSubtitle: "hidden",
                  formFieldLabel:
                    "text-muted text-xs font-medium tracking-wide uppercase mb-1",
                  formFieldInput:
                    "bg-navy border border-white/10 text-white placeholder:text-muted/50 rounded-xl px-4 py-3 text-sm focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-200 w-full",
                  formFieldInputShowPasswordButton:
                    "text-muted hover:text-white",
                  formButtonPrimary:
                    "bg-gold hover:bg-gold-light text-navy font-semibold rounded-full py-3 text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] w-full mt-2",
                  socialButtonsBlockButton:
                    "border border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-xl py-3 text-sm transition-all duration-200",
                  socialButtonsBlockButtonText: "text-white font-medium",
                  footerActionLink:
                    "text-gold hover:text-gold-light font-medium",
                  identityPreviewEditButton: "text-gold hover:text-gold-light",
                  dividerLine: "bg-white/10",
                  dividerText: "text-muted text-xs",
                  footer: "bg-transparent border-t border-white/5 mt-4 pt-4",
                  footerActionText: "text-muted text-sm",
                  formFieldErrorText: "text-danger text-xs mt-1",
                  alert:
                    "rounded-xl border border-danger/30 bg-danger/10 text-danger",
                  alertText: "text-sm",
                  main: "gap-4",
                  form: "gap-4",
                },
              }}
            />

            <p className="text-center text-muted text-xs mt-6">
              <Link href="/" className="hover:text-white transition-colors">
                ← Back to CryptoVault
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}