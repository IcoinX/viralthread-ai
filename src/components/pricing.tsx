"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Building2, CreditCard, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICING_TIERS } from "@/types";

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "crypto">("card");

  const handleSubscribe = (tierId: string) => {
    // TODO: Implement Stripe checkout or crypto payment
    console.log(`Subscribe to ${tierId} with ${paymentMethod}`);
  };

  return (
    <div className="space-y-8">
      {/* Payment Method Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex p-1 rounded-xl bg-white/5 border border-white/10">
          <button
            onClick={() => setPaymentMethod("card")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              paymentMethod === "card"
                ? "bg-white/10 text-white"
                : "text-white/60 hover:text-white"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            Card
          </button>
          <button
            onClick={() => setPaymentMethod("crypto")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              paymentMethod === "crypto"
                ? "bg-white/10 text-white"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Wallet className="w-4 h-4" />
            Crypto (Base)
          </button>
        </div>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center items-center gap-4">
        <span
          className={`text-sm ${billingCycle === "monthly" ? "text-white" : "text-white/60"}`}
        >
          Monthly
        </span>
        <button
          onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
          className="relative w-14 h-7 rounded-full bg-white/10 transition-colors"
        >
          <motion.div
            className="absolute top-1 w-5 h-5 rounded-full bg-gradient-to-r from-viral-violet to-viral-pink"
            animate={{
              left: billingCycle === "monthly" ? "4px" : "34px",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </button>
        <span
          className={`text-sm ${billingCycle === "yearly" ? "text-white" : "text-white/60"}`}
        >
          Yearly
          <span className="ml-2 text-xs text-viral-violet">Save 20%</span>
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {PRICING_TIERS.map((tier, index) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative rounded-2xl ${
              tier.popular
                ? "border-2 border-viral-violet"
                : "border border-white/10"
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="px-4 py-1 rounded-full bg-gradient-to-r from-viral-violet to-viral-pink text-white text-sm font-medium">
                  Most Popular
                </div>
              </div>
            )}

            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm h-full flex flex-col">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  {tier.id === "free" && <Sparkles className="w-5 h-5 text-viral-violet" />}
                  {tier.id === "pro" && <Zap className="w-5 h-5 text-viral-pink" />}
                  {tier.id === "agency" && <Building2 className="w-5 h-5 text-viral-fuchsia" />}
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                </div>
                <p className="text-white/60 text-sm mb-4">{tier.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    ${billingCycle === "yearly" ? Math.floor(tier.price * 0.8) : tier.price}
                  </span>
                  {tier.price > 0 && (
                    <span className="text-white/60">/month</span>
                  )}
                </div>
                {billingCycle === "yearly" && tier.price > 0 && (
                  <p className="text-sm text-viral-violet mt-1">
                    ${Math.floor(tier.price * 0.8 * 12)}/year (save ${tier.price * 12 - Math.floor(tier.price * 0.8 * 12)})
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-viral-violet flex-shrink-0 mt-0.5" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                onClick={() => handleSubscribe(tier.id)}
                variant={tier.popular ? "default" : "outline"}
                className={`w-full ${
                  tier.popular
                    ? "bg-gradient-to-r from-viral-violet to-viral-pink text-white hover:opacity-90"
                    : "border-white/20 text-white hover:bg-white/5"
                }`}
              >
                {tier.id === "free" ? "Get Started Free" : "Subscribe"}
              </Button>

              {/* Crypto badge */}
              {paymentMethod === "crypto" && tier.price > 0 && (
                <p className="text-center text-xs text-white/40 mt-3">
                  Pay with USDC on Base
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap justify-center gap-8 pt-8">
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
          </svg>
          Secure payments
        </div>
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
          Cancel anytime
        </div>
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
          </svg>
          24/7 Support
        </div>
      </div>
    </div>
  );
}