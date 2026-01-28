import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { stripe } from "./lib/stripe";
import type Stripe from "stripe";

const http = httpRouter();

// =====================================================
// WEBHOOK DE STRIPE - Procesa pagos completados
// =====================================================
http.route({
    path: "/stripe-webhook",
    method: "POST",
    handler: httpAction(async (ctx, request) => {
        console.log("🔔 Webhook recibido en /stripe-webhook");

        try {
            const sig = request.headers.get("stripe-signature");
            if (!sig) {
                console.error("❌ Falta firma de Stripe");
                return new Response("Falta la firma de Stripe", { status: 400 });
            }

            const body = await request.text();
            const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();

            // Debug logs
            console.log("📝 Longitud del body:", body.length);
            console.log("📋 Firma recibida:", sig.substring(0, 60) + "...");

            if (!webhookSecret) {
                console.error("❌ STRIPE_WEBHOOK_SECRET no está configurado");
                throw new Error("STRIPE_WEBHOOK_SECRET no está configurado");
            }

            // Verificar y construir el evento
            let event: Stripe.Event;
            try {
                event = await stripe.webhooks.constructEventAsync(body, sig, webhookSecret);
            } catch (err) {
                console.error("❌ Error verificando firma:", err);
                return new Response("Firma inválida", { status: 400 });
            }

            console.log(`📥 Evento recibido: ${event.type}`);

            // Manejar eventos de Stripe
            switch (event.type) {
                case "checkout.session.completed": {
                    const session = event.data.object as Stripe.Checkout.Session;

                    const { metadata } = session;

                    if (!metadata?.clerkId || !metadata?.plan) {
                        console.error("❌ Metadata incompleta:", { metadata });
                        throw new Error("Faltan datos necesarios en checkout session");
                    }

                    const clerkId = metadata.clerkId;
                    const plan = metadata.plan as "pro" | "enterprise";

                    // Actualizar plan del usuario en Convex
                    await ctx.runMutation(internal.functions.users.updateUserPlanInternal, {
                        clerkId: clerkId,
                        plan: plan,
                    });

                    // Guardar stripeCustomerId si existe
                    if (session.customer) {
                        await ctx.runMutation(internal.functions.users.saveStripeCustomerIdInternal, {
                            clerkId: clerkId,
                            stripeCustomerId: session.customer as string,
                        });
                    }

                    console.log(`✅ Plan actualizado a ${plan} para usuario ${clerkId}`);
                    break;
                }
                case "payment_intent.payment_failed": {
                    const paymentIntent = event.data.object as Stripe.PaymentIntent;
                    console.log("❌ Pago fallido:", paymentIntent.id);
                    break;
                }
                default:
                    console.log(`⚠️ Evento no manejado: ${event.type}`);
            }

            return new Response(JSON.stringify({ received: true }), {
                status: 200,
                headers: { "Content-Type": "application/json" }
            });

        } catch (error: unknown) {
            console.error("❌ Error interno procesando webhook:", error);
            return new Response("Internal server error", { status: 500 });
        }
    }),
});

export default http;
