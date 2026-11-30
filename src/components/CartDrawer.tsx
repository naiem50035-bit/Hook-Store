import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { GarmentSize, Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

export interface CartItem {
  key: string;
  product: Product;
  size: GarmentSize;
  color: string;
  quantity: number;
}

type PaymentMethod = 'bKash' | 'Nagad' | 'Cash on Delivery';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  total: number;
  itemCount: number;
}

const FREE_SHIPPING_THRESHOLD = 5000;
const STANDARD_SHIPPING_FEE = 120;
const MERCHANT_MFS_NUMBER = '01700-000000';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bKash');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = items.length === 0 || qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const orderTotal = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const requiresMfsDetails = paymentMethod === 'bKash' || paymentMethod === 'Nagad';

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) return;
    if (requiresMfsDetails && (!senderNumber.trim() || !transactionId.trim())) return;

    const orderNum = `HK-${Math.floor(1020 + Math.random() * 8900)}`;
    setConfirmedOrder({
      orderNumber: orderNum,
      customerName: fullName.trim(),
      paymentMethod,
      transactionId: requiresMfsDetails ? transactionId.trim().toUpperCase() : undefined,
      total: orderTotal,
      itemCount: totalCount,
    });
    onClearBag();
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#23140B]/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={handleResetAndClose}
    >
      <aside
        className="w-full max-w-md bg-white h-dvh max-h-dvh border-l border-[#EAE2D7] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EAE2D7] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="p-1.5 -ml-1.5 text-[#5E3D28] hover:text-[#23140B] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#23140B]">
              {step === 'bag' && `Shopping Bag (${totalCount})`}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close bag"
            className="w-9 h-9 flex items-center justify-center text-[#5E3D28] hover:text-[#23140B] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="w-10 h-10 text-[#3E2516] mx-auto mb-4 stroke-[1.5]" />
              <p className="text-xs text-[#7A5C48] mb-1">
                Order #{confirmedOrder.orderNumber} Confirmed
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#23140B]">
                Preparing Shipment
              </h3>
              <p className="mt-3 text-sm text-[#5E3D28] leading-relaxed">
                Thank you, {confirmedOrder.customerName}. Your HOOK capsule order ({confirmedOrder.itemCount}{' '}
                {confirmedOrder.itemCount === 1 ? 'piece' : 'pieces'}) is confirmed via{' '}
                {confirmedOrder.paymentMethod}.
              </p>

              <div className="mt-6 p-4 bg-[#FAF8F5] border border-[#EAE2D7] text-left text-xs space-y-2 text-[#5E3D28]">
                <div className="flex justify-between">
                  <span>Order Reference</span>
                  <span className="font-medium text-[#23140B] tabular-nums">
                    #{confirmedOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Method</span>
                  <span className="font-medium text-[#23140B]">{confirmedOrder.paymentMethod}</span>
                </div>
                {confirmedOrder.transactionId && (
                  <div className="flex justify-between">
                    <span>Transaction ID</span>
                    <span className="font-medium text-[#23140B] tabular-nums">
                      {confirmedOrder.transactionId}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-[#EAE2D7]">
                  <span className="font-medium text-[#23140B]">
                    {confirmedOrder.paymentMethod === 'Cash on Delivery' ? 'Total Due' : 'Total Paid'}
                  </span>
                  <span className="font-semibold text-[#23140B] tabular-nums">
                    ৳{confirmedOrder.total.toLocaleString('en-US')} BDT
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 w-full py-3 bg-[#3E2516] text-white text-sm font-medium hover:bg-[#23140B] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-9 h-9 text-[#A88F7B] mb-4 stroke-[1.25]" />
              <p className="font-display text-2xl font-medium text-[#23140B]">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[#7A5C48] max-w-xs">
                Explore tailored outerwear, organic cotton overshirts, and merino knitwear in white and brown.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 px-6 py-2.5 bg-[#3E2516] text-white text-xs font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : step === 'bag' ? (
            <div>
              {/* Shipping Threshold Notice */}
              <div className="mb-5 p-3.5 bg-[#FAF8F5] border border-[#EAE2D7] text-xs text-[#5E3D28]">
                {qualifiesFreeShipping ? (
                  <span>Complimentary express shipping unlocked.</span>
                ) : (
                  <span className="tabular-nums">
                    Add ৳{remainingForFree.toLocaleString('en-US')} more for complimentary express shipping.
                  </span>
                )}
                <div className="mt-2 h-1 w-full bg-[#E6DDD1] overflow-hidden">
                  <div
                    className="h-full bg-[#3E2516] transition-transform duration-200 origin-left"
                    style={{
                      transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})`,
                    }}
                  />
                </div>
              </div>

              {/* Line Items */}
              <ul className="divide-y divide-[#EAE2D7]">
                {items.map((item) => (
                  <li key={item.key} className="py-4 flex gap-4">
                    <div className="w-20 h-24 bg-[#FAF8F5] shrink-0 overflow-hidden border border-[#EAE2D7]">
                      <ProductImage
                        src={item.product.image}
                        alt={item.product.imageAlt}
                        title={item.product.name}
                        className={`w-full h-full object-cover ${item.product.imagePosition ?? 'object-center'}`}
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-[#23140B] leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-[#8C715E] hover:text-[#23140B] p-1 -mr-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-[#7A5C48]">
                          {item.color} · Size {item.size}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E6DDD1]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#5E3D28] hover:bg-[#FAF8F5] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium text-[#23140B] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#5E3D28] hover:bg-[#FAF8F5] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-[#23140B] tabular-nums">
                          ৳{(item.product.price * item.quantity).toLocaleString('en-US')}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <form
              id="hook-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4 pb-6"
            >
              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#3E2516] mb-1.5">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Amina Rahman"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516]"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#3E2516] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+880 1700-000000"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516]"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-[#3E2516] mb-1.5">
                  Delivery Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House 14, Road 6, Banani, Dhaka"
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516]"
                />
              </div>

              <div className="pt-2">
                <span className="block text-xs font-medium text-[#3E2516] mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['bKash', 'Nagad', 'Cash on Delivery'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2.5 px-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        paymentMethod === method
                          ? 'bg-[#3E2516] border-[#3E2516] text-white'
                          : 'bg-white border-[#D8CEC1] text-[#3E2516] hover:border-[#8B5E3C]'
                      }`}
                    >
                      {method === 'Cash on Delivery' ? 'Cash (COD)' : method}
                    </button>
                  ))}
                </div>
              </div>

              {requiresMfsDetails && (
                <div className="p-4 bg-[#FAF8F5] border border-[#EAE2D7] space-y-3">
                  <div className="text-xs text-[#5E3D28] leading-relaxed">
                    <p className="font-semibold text-[#23140B]">
                      {paymentMethod} Merchant / Send Money
                    </p>
                    <p className="mt-1 tabular-nums">
                      Send <strong className="text-[#23140B]">৳{orderTotal.toLocaleString('en-US')} BDT</strong> to{' '}
                      <strong className="text-[#23140B]">{MERCHANT_MFS_NUMBER}</strong>, then enter your details below.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-mfs-number"
                      className="block text-xs font-medium text-[#3E2516] mb-1.5"
                    >
                      Your {paymentMethod} Number
                    </label>
                    <input
                      id="checkout-mfs-number"
                      type="tel"
                      required
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-trx-id"
                      className="block text-xs font-medium text-[#3E2516] mb-1.5"
                    >
                      {paymentMethod} Transaction ID (TrxID)
                    </label>
                    <input
                      id="checkout-trx-id"
                      type="text"
                      required
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="8N7A6B5C4D"
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516] uppercase"
                    />
                  </div>
                </div>
              )}

              {/* Order Summary & Place Order inside scroll flow so it never sits over the mobile keyboard */}
              <div className="mt-6 pt-5 border-t border-[#EAE2D7]">
                <div className="space-y-1.5 text-xs text-[#5E3D28] mb-4 bg-[#FAF8F5] p-4 border border-[#EAE2D7]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#23140B]">
                      ৳{subtotal.toLocaleString('en-US')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="tabular-nums font-medium text-[#23140B]">
                      {shippingFee === 0 ? 'Complimentary' : `৳${shippingFee.toLocaleString('en-US')}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E6DDD1] text-sm font-semibold text-[#23140B]">
                    <span>Total</span>
                    <span className="tabular-nums">
                      ৳{orderTotal.toLocaleString('en-US')} BDT
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#3E2516] text-white text-sm font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
                >
                  Place Order (৳{orderTotal.toLocaleString('en-US')} BDT)
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Bag Step Footer Totals & Proceed CTA */}
        {items.length > 0 && step === 'bag' && (
          <div className="px-6 py-5 border-t border-[#EAE2D7] bg-[#FAF8F5] shrink-0">
            <div className="space-y-1.5 text-xs text-[#5E3D28] mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#23140B]">
                  ৳{subtotal.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="tabular-nums font-medium text-[#23140B]">
                  {shippingFee === 0 ? 'Complimentary' : `৳${shippingFee.toLocaleString('en-US')}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6DDD1] text-sm font-semibold text-[#23140B]">
                <span>Total</span>
                <span className="tabular-nums">
                  ৳{orderTotal.toLocaleString('en-US')} BDT
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 px-6 bg-[#3E2516] text-white text-sm font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
