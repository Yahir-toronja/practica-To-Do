import Stripe from "stripe";

// Inicializar Stripe con la clave secreta
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2025-12-15.clover" as Stripe.LatestApiVersion,
});

export { stripe };
