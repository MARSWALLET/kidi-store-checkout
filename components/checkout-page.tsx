"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, Moon, Sun, Store } from "lucide-react"
import { ImageCarousel } from "@/components/image-carousel"
import { PaymentModal } from "@/components/payment-modal"
import { useTheme } from "@/components/theme-provider"

export default function CheckoutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const productImages = [
    "/delicious-gourmet-burger-with-fries.jpg",
    "/fresh-salad-bowl-with-vegetables.jpg",
    "/pasta-with-rich-sauce.png",
    "/dessert-chocolate-cake.jpg",
  ]

  const productName = "Signature Meal Combo"
  const productPrice = 45.99
  const productTax = 4.14

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-foreground">
                <Store className="h-6 w-6 text-background" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Kidi Store</h1>
                <p className="text-xs text-muted-foreground">Premium Restaurant</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="h-10 w-10 rounded-full bg-transparent"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          {/* Product title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold md:text-4xl">{productName}</h2>
            <p className="mt-2 text-muted-foreground">Experience our chef's special combination meal</p>
          </div>

          <div className="mb-8">
            <ImageCarousel images={productImages} autoRotate interval={4000} />
          </div>

          <div className="mb-8 rounded-2xl bg-card p-6 shadow-sm">
            <div className="flex items-baseline justify-between">
              <span className="text-lg text-muted-foreground">Price</span>
              <div className="text-right">
                <span className="text-4xl font-bold">${productPrice.toFixed(2)}</span>
                <p className="mt-1 text-sm text-muted-foreground">+${productTax.toFixed(2)} tax</p>
              </div>
            </div>
          </div>

          <div className="mb-8 rounded-2xl border border-border bg-muted/30 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-background">
                <MapPin className="h-6 w-6 text-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 font-semibold">Delivery Address</h3>
                <p className="text-muted-foreground">
                  8 The Green Ste R, Dover Country
                  <br />
                  Delaware, D19901
                  <br />
                  United States
                </p>
              </div>
            </div>
          </div>

          {/* Product description */}
          <div className="mb-8 space-y-4">
            <h3 className="text-xl font-semibold">What's Included</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                Premium quality ingredients
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                Chef's special preparation
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                Fresh daily delivery
              </li>
              <li className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-foreground" />
                Satisfaction guaranteed
              </li>
            </ul>
          </div>

          <div className="sticky bottom-0 bg-background pb-6 pt-4">
            <Button
              onClick={() => setIsModalOpen(true)}
              className="h-14 w-full text-lg font-semibold shadow-lg"
              size="lg"
            >
              Continue to Pay
            </Button>
          </div>
        </div>
      </main>

      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productImage={productImages[0]}
        productName={productName}
        price={productPrice}
        tax={productTax}
      />
    </div>
  )
}
