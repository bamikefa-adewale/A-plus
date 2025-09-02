import { useEffect, useState } from "react";
import Logo from "../components/ui/Logo";
import useAddSubscription from "../hooks/useAddSubscription";
import useCurrentUser from "../hooks/useCurrentUser";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router";
import type { PaypalPayload } from "@/types/paypal-payload";

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get('plan') || 'full_core';
  const price = searchParams.get('price') || '49.99';

  // Debug logging
  console.log('Checkout page loaded with:', { plan, price, searchParams: Object.fromEntries(searchParams) });

  const { mutate } = useAddSubscription();
  const { currentUser } = useCurrentUser();
  const user = currentUser?.user;

  const navigate = useNavigate()

  const [isPayPalLoaded, setIsPayPalLoaded] = useState(false);

  const loadPayPalScript = () => {
    if (document.getElementById("paypal-sdk")) {
      // Script already exists, check if PayPal is loaded
      if (window.paypal && window.paypal.FUNDING) {
        setIsPayPalLoaded(true);
      }
      return;
    }
    const script = document.createElement("script");
    script.id = "paypal-sdk";
    script.src = `https://www.paypal.com/sdk/js?client-id=AbPIDpSMmU6vvm9-kCkfsn0XEjG4e0EYwvUJtGT4nX5FBgBdpjRazdpEfC-PgJjogxbz6ai6YZqWXVbp&currency=USD&intent=capture&enable-funding=card`;
    script.async = true;
    script.onload = () => {
      if (window.paypal && window.paypal.FUNDING) {
        setIsPayPalLoaded(true);
        renderButtons("#paypal-btn", window.paypal.FUNDING.PAYPAL);
        if (window.paypal.FUNDING && window.paypal.FUNDING.CARD) {
          renderButtons("#card-btn", window.paypal.FUNDING.CARD);
        } else {
          const cardFallback = document.getElementById("card-fallback");
          if (cardFallback) {
            cardFallback.style.display = "block";
          }
        }
      }
    };
    document.body.appendChild(script);
  };

  const clearButtonContainer = (target: string) => {
    const container = document.querySelector(target);
    if (container) {
      container.innerHTML = "";
    }
  };

  const renderButtons = (target: string, fundingSource: any) => {
    if (!window.paypal) return;

    if (!window.paypal || !window.paypal.Buttons) return;

    // Clear the container before rendering new buttons
    clearButtonContainer(target);

    window.paypal
      .Buttons({
        fundingSource,
        style: {
          layout: "vertical",
          shape: "rect",
          label:
            fundingSource === window.paypal?.FUNDING?.PAYPAL ? "paypal" : "pay",
        },
        createOrder: (_: any, actions: any) => {
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [
              {
                description: `Subscription: ${plan}`,
                amount: { currency_code: "USD", value: Number(price) },
              },
            ],
          });
        },
        onApprove: (_: any, actions: any) => {
          return actions.order.capture().then((details: PaypalPayload) => {
            // Create subscription payload
            const subscriptionPayload = {
              user_id: user?.id || '',
              plan: plan as 'core1' | 'core2' | 'full_core',
              amount: parseFloat(price),
              transaction_id: details.id,
              months: plan === 'full_core' ? 3 : 1 // core1/core2: 1 month, full_core: 3 months
            };

            mutate(subscriptionPayload);
            toast.success(`Subscription for ${plan} added successfully!`);
            navigate("/home");
          });
        },
        onError: (err: any) => {
          console.error(err);
          toast.error("Payment error in Sandbox demo. See console for details.");
        },
      })
      .render(target)
      .catch(() => {
        if (target === "#card-btn") {
          const cardFallback = document.getElementById("card-fallback");
          if (cardFallback) {
            cardFallback.style.display = "block";
          }
        }
      });
  };

  useEffect(() => {
    loadPayPalScript();
  }, []); // Only run once on mount

  useEffect(() => {
    // Re-render buttons when selectedPlan changes and PayPal is loaded
    if (isPayPalLoaded && window.paypal && window.paypal.FUNDING) {
      renderButtons("#paypal-btn", window.paypal.FUNDING.PAYPAL);
      if (window.paypal.FUNDING && window.paypal.FUNDING.CARD) {
        renderButtons("#card-btn", window.paypal.FUNDING.CARD);
      } else {
        const cardFallback = document.getElementById("card-fallback");
        if (cardFallback) {
          cardFallback.style.display = "block";
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan, isPayPalLoaded]);

  // Get plan display name
  const getPlanDisplayName = (planType: string) => {
    switch (planType) {
      case 'core1':
        return 'Core 1';
      case 'core2':
        return 'Core 2';
      case 'full_core':
        return 'Full Core';
      default:
        return planType;
    }
  };

  return (
    <div className=" lg:p-40 p-4 text-[#e6edf3] font-sans bg-[#0b0f16] min-h-screen">
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-semibold flex items-center gap-2 text-white">
          Secure Checkout — <Logo size="sm" />
        </h1>

        {/* Subscription Plan Display */}
        <div className="bg-[#1a1f2e] p-6 rounded-lg border border-[#2d3748]">
          <h2 className="text-xl font-semibold text-white mb-2">
            {getPlanDisplayName(plan)} Subscription
          </h2>
          <p className="text-gray-300 mb-2">
            Duration: {plan === 'full_core' ? '3 months' : '1 month'}
          </p>
          <p className="text-2xl font-bold text-green-400">
            ${price}
          </p>
          {plan === 'full_core' && (
            <p className="text-sm text-blue-400 mt-2">
              ⭐ Extends existing subscriptions by 3 months
            </p>
          )}
          {(plan === 'core1' || plan === 'core2') && (
            <p className="text-sm text-blue-400 mt-2">
              🔄 Merges with existing subscription time (1 month plan)
            </p>
          )}
        </div>

        <p className="text-sm text-white">
          Secure checkout with PayPal.
          <br />
          You'll be redirected to PayPal to complete payment. After success,
          <span className="text-blue-400 mx-1">
            you'll have access to the test.
          </span>
          <br />
        </p>
        <p className="text-white">
          If you have any issues, please contact us at <a href="mailto:support@digitaledgeprep.com" className="text-orange-400">support@digitaledgeprep.com</a>
        </p>
      </div>

      <div className="text-sm text-gray-300 mb-4">Pay with</div>
      <div className="grid gap-4 mb-4">
        <div id="paypal-btn" />
        <div id="card-btn" />
        <div
          id="card-fallback"
          className="text-sm text-gray-400"
          style={{ display: "none" }}
        >
          Card checkout isn't available in your region/account config yet. Your
          account may need Advanced Cards enabled.
        </div>
      </div>

      <div className="text-sm text-gray-400 mb-6">
        You'll be redirected to PayPal to complete payment. After success,
        you'll see a Sandbox success alert (no real charge).
      </div>
      <footer className="text-xs text-gray-500 flex items-center gap-2">
        Powered by <Logo size="sm" />
      </footer>
    </div>
  );
}
