import { stripe } from "../lib/stripe";
import { action } from "../_generated/server";
import { v } from "convex/values";

// Precio por defecto si no viene de Sanity (en centavos)
const PRECIO_PRO_DEFAULT = 999; // $9.99 USD

/**
 * Action para crear una sesión de Stripe Checkout
 * Recibe el precio desde Sanity vía frontend
 */
export const createCheckoutSession = action({
  args: {
    email: v.string(),
    clerkId: v.string(),
    precioProCentavos: v.optional(v.number()), // Precio desde Sanity
  },
  handler: async (ctx, args): Promise<{ url: string | null; customerId: string }> => {
    const { email, clerkId, precioProCentavos } = args;

    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

    if (!appUrl) {
      throw new Error(
        "NEXT_PUBLIC_APP_URL no está configurada. Por favor configura esta variable de entorno."
      );
    }

    // Usar precio de Sanity o fallback
    const precioPro = precioProCentavos ?? PRECIO_PRO_DEFAULT;

    // Crear o recuperar cliente de Stripe
    let customerId: string;

    // Buscar si ya existe un cliente con este email
    const existingCustomers = await stripe.customers.list({
      email: email,
      limit: 1,
    });

    if (existingCustomers.data.length > 0) {
      customerId = existingCustomers.data[0].id;
    } else {
      // Crear nuevo cliente
      const customer = await stripe.customers.create({
        email: email,
        metadata: {
          clerkId: clerkId,
        },
      });
      customerId = customer.id;
    }

    //link de la pagina
    const appUrl2 = "http://localhost:3000";

    // Crear sesión de checkout
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Plan Pro - To-Do List",
              description: "Tareas ilimitadas para tu productividad",
            },
            unit_amount: precioPro,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${appUrl2}/pago/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl2}/pago/cancelado`,
      metadata: {
        clerkId: clerkId,
        plan: "pro",
      },
    });

    return { url: session.url, customerId };
  },
});
