"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui";
import Link from "next/link";
import { ShoppingBag, Zap, TruckIcon } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-gradient-to-br from-street-black via-concrete-900 to-street-black overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 bg-graffiti-texture opacity-20"></div>

        {/* Diagonal Slash Overlay */}
        <div className="absolute inset-0 bg-street-red/10 diagonal-slash"></div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-street-red mb-6 text-shadow-strong">
              STREETSHOP.AT
            </h1>
            <p className="text-2xl md:text-3xl text-concrete-300 mb-4 font-semibold">
              OFFICIAL STORE
            </p>
            <p className="text-lg md:text-xl text-concrete-400 mb-12 max-w-2xl mx-auto">
              Authentische Street Culture aus Österreich. King Orgasmus Official Merch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/produkte">
                <Button size="lg" variant="primary">
                  <ShoppingBag className="inline mr-2" size={20} />
                  Jetzt Shoppen
                </Button>
              </Link>
              <Link href="/produkte?filter=new">
                <Button size="lg" variant="secondary">
                  <Zap className="inline mr-2" size={20} />
                  Neuheiten
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-street-white/50 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-street-red rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-concrete-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center p-6 border-2 border-concrete-700 hover:border-street-red transition-colors"
            >
              <TruckIcon className="mx-auto mb-4 text-street-red" size={48} />
              <h3 className="font-bebas text-2xl text-street-white mb-2">Kostenloser Versand</h3>
              <p className="text-concrete-400">Ab €50 Bestellwert innerhalb Österreichs</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center p-6 border-2 border-concrete-700 hover:border-street-red transition-colors"
            >
              <ShoppingBag className="mx-auto mb-4 text-street-red" size={48} />
              <h3 className="font-bebas text-2xl text-street-white mb-2">Sichere Bezahlung</h3>
              <p className="text-concrete-400">Stripe, Apple Pay, Google Pay, Klarna</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6 border-2 border-concrete-700 hover:border-street-red transition-colors"
            >
              <Zap className="mx-auto mb-4 text-street-red" size={48} />
              <h3 className="font-bebas text-2xl text-street-white mb-2">Limitierte Drops</h3>
              <p className="text-concrete-400">Exklusive Releases & Special Editions</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-24 bg-street-black">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-bebas text-5xl md:text-7xl text-street-yellow mb-6">
              COMING SOON
            </h2>
            <p className="text-xl text-concrete-300 mb-8 max-w-2xl mx-auto">
              Wir arbeiten an etwas Spektakulärem. Der Launch steht kurz bevor.
            </p>
            <div className="w-32 h-1 bg-street-red mx-auto"></div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
