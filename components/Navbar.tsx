'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Menu, X, ShoppingBag, ChevronLeft, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart, productSlugForItem } from '@/contexts/CartContext'
import { useLanguage } from '@/contexts/LanguageContext'
import PriceDisplay from '@/components/PriceDisplay'
import ContactModal from '@/components/ContactModal'
import { useScrollLock } from '@/lib/useScrollLock'
import { computeOrderTotals, VOLUME_DISCOUNT_FROM } from '@/lib/pricing'
import EarliestDelivery from '@/components/EarliestDelivery'
import CartSizeToggle from '@/components/cart/CartSizeToggle'
import QuantityStepper from '@/components/cart/QuantityStepper'
import { isSizeAvailable } from '@/lib/availability'
import { XmasLights, XmasLogoStar } from '@/components/seasonal/XmasDeko'

export default function Navbar({ minimal = false }: { minimal?: boolean }) {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const { locale, setLocale, t } = useLanguage()
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    updateSize,
    removeItem,
    totalPrice,
    cartItemCount,
  } = useCart()
  const totals = computeOrderTotals(totalPrice)
  // A cart saved before a size was paused may still hold it: the line says so
  // (CartSizeToggle) and the checkout stays shut until it is switched or removed.
  const hasPausedSize = cartItems.some(item => !isSizeAvailable(item.size))

  const handleCheckout = () => {
    if (hasPausedSize) return
    setIsCartOpen(false)
    router.push('/checkout')
  }

  // Stop the page behind the cart/menu from scrolling while an overlay is open.
  useScrollLock(isCartOpen || isMobileMenuOpen)

  const mobileLinks = [
    { href: '/bestellen', label: t.nav.order },
    { href: '/uber-uns', label: t.nav.aboutUs },
    { href: '/#firmen', label: t.nav.business },
    { href: '/versand', label: t.footer.shipping },
    { href: '/faq', label: t.footer.faq },
  ]

  // Minimal mode (checkout): sin menú ni carrito. La única salida es volver a
  // la tienda; cuantas menos distracciones en caja, menos abandono.
  if (minimal) {
    return (
      <nav className="sticky top-0 bg-[#651A1A] border-b border-[#8B3A3A] z-30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex-1">
              <Link
                href="/"
                className="inline-flex items-center gap-1 -ml-2 py-2 pr-2 text-[#F5E6D3] hover:text-white transition-colors text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                {t.cart.shop}
              </Link>
            </div>
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/Emilia (6).png"
                alt="Emilia"
                width={180}
                height={50}
                className="object-contain max-w-[100px] sm:max-w-[120px] md:max-w-[170px]"
                priority
              />
            </Link>
            <div className="flex items-center gap-2 flex-1 justify-end">
              <button
                onClick={() => setLocale(locale === 'de' ? 'en' : 'de')}
                aria-label={locale === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
                className="sm:hidden flex h-10 items-center justify-center rounded-md px-1.5 text-[#F5E6D3]/80 text-xs font-bold tracking-widest active:bg-white/15 active:text-white transition-colors"
              >
                {locale === 'de' ? 'EN' : 'DE'}
              </button>
              <div className="hidden sm:flex items-center text-[#F5E6D3] text-xs font-bold tracking-widest">
                <button
                  onClick={() => setLocale('de')}
                  className={`px-2 py-2 transition-opacity duration-200 ${locale === 'de' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                >
                  DE
                </button>
                <span className="opacity-30">|</span>
                <button
                  onClick={() => setLocale('en')}
                  className={`px-2 py-2 transition-opacity duration-200 ${locale === 'en' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <>
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
      <nav className="sticky top-0 bg-[#651A1A] border-b border-[#8B3A3A] z-30 transition-all duration-300">
        <XmasLights />
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Left Side - Order & About */}
            <div className="flex-1 flex items-center gap-2 md:gap-8">
              {/* Mobile menu trigger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label={locale === 'de' ? 'Menü öffnen' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                className="sm:hidden -ml-2 flex h-11 w-11 items-center justify-center text-[#F5E6D3] hover:text-white transition-colors"
              >
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              </button>
              <Link
                href="/bestellen"
                className="group relative hidden sm:block text-white hover:text-white transition-colors duration-300 text-xs font-bold tracking-[0.12em] sm:tracking-[0.2em] uppercase whitespace-nowrap"
              >
                {t.nav.order}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-[#D4AF85] transition-all duration-300" />
              </Link>
              <Link
                href="/uber-uns"
                className="group relative hidden sm:block text-[#F5E6D3] hover:text-white transition-colors duration-300 text-xs font-medium tracking-[0.2em] uppercase"
              >
                {t.nav.aboutUs}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF85] transition-all duration-300 group-hover:w-full" />
              </Link>
              {/* md, not sm: three links next to the logo only fit from tablet width. */}
              <Link
                href="/#firmen"
                className="group relative hidden md:block text-[#F5E6D3] hover:text-white transition-colors duration-300 text-xs font-medium tracking-[0.2em] uppercase whitespace-nowrap"
              >
                {t.nav.business}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D4AF85] transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>

            {/* Logo - Centered */}
            <Link href="/" className="relative flex-shrink-0">
              <XmasLogoStar />
              <Image
                src="/Emilia (6).png"
                alt="Emilia"
                width={180}
                height={50}
                className="object-contain max-w-[100px] sm:max-w-[120px] md:max-w-[170px]"
                priority
              />
            </Link>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end">
              {/* Mobile: one compact button showing the language you'd switch TO,
                  so it stays reachable without the "DE | EN" pair eating the header. */}
              <button
                onClick={() => setLocale(locale === 'de' ? 'en' : 'de')}
                aria-label={locale === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
                className="sm:hidden flex h-10 items-center justify-center rounded-md px-1.5 text-[#F5E6D3]/80 text-xs font-bold tracking-widest active:bg-white/15 active:text-white transition-colors"
              >
                {locale === 'de' ? 'EN' : 'DE'}
              </button>

              {/* Desktop keeps the explicit pair */}
              <div className="hidden sm:flex items-center text-[#F5E6D3] text-xs font-bold tracking-widest">
                <button
                  onClick={() => setLocale('de')}
                  className={`px-2 py-2 transition-opacity duration-200 ${locale === 'de' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                >
                  DE
                </button>
                <span className="opacity-30">|</span>
                <button
                  onClick={() => setLocale('en')}
                  className={`px-2 py-2 transition-opacity duration-200 ${locale === 'en' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                >
                  EN
                </button>
              </div>

              {/* Shopping Bag */}
              <Button
                variant="ghost"
                size="icon"
                className="text-[#F5E6D3] hover:text-white hover:bg-white/10 relative rounded-full w-10 h-10 transition-all duration-300"
                aria-label="Shopping bag"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
                {cartItemCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-[#D4AF85] text-[#651A1A] rounded-full text-[9px] font-black flex items-center justify-center shadow-sm transform scale-100 transition-transform duration-300">
                    {cartItemCount}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          <div
            className="sm:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-in fade-in duration-200"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <div className="sm:hidden fixed left-0 top-0 h-full w-[82%] max-w-xs bg-[#651A1A] z-50 shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
              <Image
                src="/Emilia (6).png"
                alt="Emilia"
                width={180}
                height={50}
                className="object-contain max-w-[110px]"
              />
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label={locale === 'de' ? 'Menü schliessen' : 'Close menu'}
                className="-mr-2 flex h-11 w-11 items-center justify-center text-[#F5E6D3] hover:text-white transition-colors"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-4">
              <ul>
                {mobileLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center py-4 text-[#F5E6D3] text-sm font-bold tracking-[0.15em] uppercase border-b border-white/10 active:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      setIsContactModalOpen(true)
                    }}
                    className="w-full flex items-center py-4 text-[#F5E6D3] text-sm font-bold tracking-[0.15em] uppercase border-b border-white/10 active:text-white"
                  >
                    {t.footer.contact}
                  </button>
                </li>
              </ul>
            </nav>

            {/* Language switcher - full size targets now that there is room */}
            <div className="px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] border-t border-white/10">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLocale('de')}
                  className={`flex-1 py-3 rounded-lg text-xs font-bold tracking-widest transition-colors ${locale === 'de' ? 'bg-[#D4AF85] text-[#651A1A]' : 'bg-white/10 text-[#F5E6D3]'}`}
                >
                  DE
                </button>
                <button
                  onClick={() => setLocale('en')}
                  className={`flex-1 py-3 rounded-lg text-xs font-bold tracking-widest transition-colors ${locale === 'en' ? 'bg-[#D4AF85] text-[#651A1A]' : 'bg-white/10 text-[#F5E6D3]'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Shopping Cart Sidebar */}
      {isCartOpen && (
        <>
          {/* Overlay with blur */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Cart Panel */}
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl overflow-y-auto animate-slide-in">
            {/* Header */}
            <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-100 p-6 z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-medium tracking-wide text-black uppercase">{t.cart.title}</h2>
                  <p className="text-xs text-gray-500 mt-1 font-light tracking-wider">{cartItemCount} {t.cart.items}</p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-black hover:opacity-50 transition-opacity duration-200"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="p-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[50vh] text-center">
                  <ShoppingBag className="w-12 h-12 text-gray-200 mb-4" strokeWidth={1} />
                  <h3 className="text-lg font-medium text-black mb-2 tracking-wide">{t.cart.empty}</h3>
                  <p className="text-sm text-gray-500 mb-8 font-light">{t.cart.emptyDesc}</p>
                  <Link href="/">
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-black text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-gray-900 transition-colors duration-300"
                    >
                      {t.cart.shop}
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-8">
                  {cartItems.map((item) => {
                    const slug = productSlugForItem(item)
                    return (
                    <div key={item.id} className="flex gap-6">
                      {/* Image */}
                      <div className="w-24 h-24 bg-gray-50 overflow-hidden flex-shrink-0 relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between gap-3 py-1">
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              {/* People tapped the name expecting the cake's page. */}
                              {slug ? (
                                <Link
                                  href={`/product/${slug}`}
                                  onClick={() => setIsCartOpen(false)}
                                  className="font-medium text-base text-black tracking-wide uppercase underline-offset-4 hover:underline"
                                >
                                  {item.name}
                                </Link>
                              ) : (
                                <h3 className="font-medium text-base text-black tracking-wide uppercase">{item.name}</h3>
                              )}
                              {item.price === 13.5 && (
                                <span className="bg-[#651A1A] text-[#F5E6D3] text-[9px] px-1.5 py-0.5 rounded-sm tracking-widest font-bold">
                                  {t.cart.offer}
                                </span>
                              )}
                            </div>
                            {slug ? (
                              <CartSizeToggle
                                size={item.size}
                                onChange={(size) => updateSize(item.id, size)}
                                personsLabel={t.cart.persons}
                                className="mt-2"
                              />
                            ) : (
                              <>
                                <p className="text-xs text-gray-500 mt-1 font-light">{item.size} {t.cart.persons}</p>
                                {!isSizeAvailable(item.size) && (
                                  <p role="alert" className="mt-1 text-xs font-semibold leading-snug text-red-700">
                                    {t.cart.sizeUnavailable}
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            aria-label={t.cart.remove}
                            className="-m-2 p-2 text-gray-300 hover:text-black transition-colors duration-200"
                          >
                            <X className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="flex items-end justify-between">
                          {slug ? (
                            <QuantityStepper
                              quantity={item.quantity}
                              onChange={(quantity) => updateQuantity(item.id, quantity)}
                              onRemove={() => removeItem(item.id)}
                              labels={t.cart}
                            />
                          ) : (
                            <span className="text-xs text-gray-500">{item.quantity} ×</span>
                          )}
                          <PriceDisplay amount={item.price * item.quantity} className="text-lg font-black text-black tracking-wide" />
                        </div>
                      </div>
                    </div>
                    )
                  })}
                  <p className="flex items-start gap-2 text-xs leading-snug text-gray-500">
                    <Gift className="mt-0.5 h-4 w-4 shrink-0 text-[#651A1A]" strokeWidth={1.75} />
                    {t.forYou.hint}
                  </p>
                </div>
              )}
            </div>

            {/* Checkout Section */}
            {cartItems.length > 0 && (
              <div className="sticky bottom-0 bg-white border-t border-gray-100 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-5">
                <div className="space-y-3">
                    {totals.discount > 0 ? (
                      <div className="flex items-center justify-between gap-3 text-[#651A1A] bg-[#F5E6D3]/30 border border-[#D4AF85]/30 p-3 rounded-lg">
                        <span className="text-xs font-bold tracking-widest uppercase">{t.cart.discountActivated}</span>
                        <span className="text-xs font-bold font-serif flex items-center">
                          -<PriceDisplay
                            amount={totals.discount}
                            className="text-base font-black"
                            currencyClassName="text-[0.5em] opacity-100"
                          />
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2 bg-gray-50 p-3 rounded-lg">
                        <div className="flex justify-between text-xs uppercase tracking-wider text-gray-600 font-medium">
                          <span>{t.cart.untilDiscount}</span>
                          <span>{t.cart.remaining((VOLUME_DISCOUNT_FROM - totalPrice).toFixed(2))}</span>
                        </div>
                        <div className="h-1 bg-gray-200 w-full overflow-hidden rounded-full">
                          <div
                            className="h-full bg-[#651A1A] transition-all duration-500 rounded-full"
                            style={{ width: `${Math.min(100, (totalPrice / VOLUME_DISCOUNT_FROM) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-light text-gray-500">
                    <span>{t.cart.subtotal}</span>
                    <PriceDisplay amount={totalPrice} className="text-sm font-bold text-black" />
                  </div>
                  <div className="flex items-center justify-between text-sm font-light text-gray-500">
                    <span>{t.cart.shipping}</span>
                    {totals.shipping === 0 ? (
                      <span className="text-sm font-bold text-green-600">{t.cart.free}</span>
                    ) : (
                      <PriceDisplay amount={totals.shipping} className="text-sm font-bold text-black" />
                    )}
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex items-center justify-between text-sm font-black text-[#651A1A]">
                      <span>{t.cart.discount}</span>
                      <span className="flex items-center">
                        -<PriceDisplay
                          amount={totals.discount}
                          className="text-sm"
                          currencyClassName="text-[0.6em] opacity-100"
                        />
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-lg font-black text-black pt-2 border-t border-gray-100">
                    <span>{t.cart.total}</span>
                    <PriceDisplay amount={totals.total} className="text-2xl font-black" />
                  </div>
                </div>

                <EarliestDelivery className="justify-center text-xs text-gray-600" />

                <button
                  onClick={handleCheckout}
                  disabled={hasPausedSize}
                  className="w-full bg-black text-white py-4 text-sm font-medium tracking-[0.2em] uppercase hover:bg-[#651A1A] transition-colors duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  {t.cart.checkout}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  )
}
