import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, CreditCard, Ticket, Plus, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { useCart } from '../context/CartContext';
import { useOrder } from '../context/OrderContext';
import { mockRestaurants, mockAddresses, mockPaymentMethods, validCoupons, Address, PaymentMethod } from '../data/mockData';
import { toast } from 'sonner';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, getTotal, restaurantId, clearCart } = useCart();
  const { createOrder } = useOrder();

  const [selectedAddress, setSelectedAddress] = useState<Address | null>(mockAddresses[0]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(mockPaymentMethods[0]);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<typeof validCoupons[0] | null>(null);
  const [showAddressDialog, setShowAddressDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);
  const subtotal = getTotal();
  const deliveryFee = restaurant?.deliveryFee || 0;
  
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'percentage') {
      discount = (subtotal * appliedCoupon.discount) / 100;
    } else {
      discount = appliedCoupon.discount;
    }
  }

  const total = subtotal + deliveryFee - discount;

  if (items.length === 0) {
    navigate('/');
    return null;
  }

  const handleApplyCoupon = () => {
    const coupon = validCoupons.find((c) => c.code === couponCode.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      toast.success(`Cupom ${coupon.code} aplicado!`);
    } else {
      toast.error('Cupom inválido');
    }
  };

  const handleConfirmOrder = async () => {
    if (!selectedAddress || !selectedPayment) {
      toast.error('Selecione endereço e forma de pagamento');
      return;
    }

    setIsProcessing(true);

    // Simular processamento
    await new Promise((resolve) => setTimeout(resolve, 2000));

    createOrder(
      restaurantId!,
      restaurant!.name,
      items,
      selectedAddress,
      selectedPayment,
      subtotal,
      deliveryFee,
      discount,
      appliedCoupon?.code
    );

    clearCart();
    navigate('/order-processing');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('/cart')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-semibold text-xl">Finalizar pedido</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {/* Address */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gray-600" />
                <h3 className="font-semibold">Endereço de entrega</h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddressDialog(true)}
              >
                Alterar
              </Button>
            </div>
            {selectedAddress ? (
              <div className="ml-7 text-sm">
                <p className="font-medium">{selectedAddress.label}</p>
                <p className="text-gray-600">
                  {selectedAddress.street}, {selectedAddress.number}
                  {selectedAddress.complement && ` - ${selectedAddress.complement}`}
                </p>
                <p className="text-gray-600">
                  {selectedAddress.neighborhood} - {selectedAddress.city}/{selectedAddress.state}
                </p>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="ml-7"
                onClick={() => setShowAddressDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar endereço
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Payment */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-gray-600" />
                <h3 className="font-semibold">Forma de pagamento</h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPaymentDialog(true)}
              >
                Alterar
              </Button>
            </div>
            {selectedPayment ? (
              <div className="ml-7 text-sm">
                <p className="font-medium">{selectedPayment.label}</p>
                {selectedPayment.cardNumber && (
                  <p className="text-gray-600">{selectedPayment.cardNumber}</p>
                )}
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="ml-7"
                onClick={() => setShowPaymentDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar pagamento
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Coupon */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Ticket className="w-5 h-5 text-gray-600" />
              <h3 className="font-semibold">Cupom de desconto</h3>
            </div>
            {appliedCoupon ? (
              <div className="ml-7">
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                  <div>
                    <p className="font-medium text-green-700">{appliedCoupon.code}</p>
                    <p className="text-sm text-green-600">
                      {appliedCoupon.type === 'percentage'
                        ? `${appliedCoupon.discount}% de desconto`
                        : `R$ ${appliedCoupon.discount.toFixed(2)} de desconto`}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setAppliedCoupon(null);
                      setCouponCode('');
                    }}
                  >
                    Remover
                  </Button>
                </div>
              </div>
            ) : (
              <div className="ml-7 flex gap-2">
                <Input
                  placeholder="Digite o cupom"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                />
                <Button onClick={handleApplyCoupon}>Aplicar</Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Summary */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Resumo do pedido</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Taxa de entrega</span>
                <span>R$ {deliveryFee.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Desconto</span>
                  <span>- R$ {discount.toFixed(2)}</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Confirm Button (Fixed) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
        <div className="max-w-3xl mx-auto">
          <Button
            onClick={handleConfirmOrder}
            disabled={!selectedAddress || !selectedPayment || isProcessing}
            className="w-full"
            size="lg"
          >
            {isProcessing ? 'Processando...' : `Confirmar pedido • R$ ${total.toFixed(2)}`}
          </Button>
        </div>
      </div>

      {/* Address Dialog */}
      <Dialog open={showAddressDialog} onOpenChange={setShowAddressDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Selecionar endereço</DialogTitle>
          </DialogHeader>
          <RadioGroup
            value={selectedAddress?.id}
            onValueChange={(value) => {
              const addr = mockAddresses.find((a) => a.id === value);
              setSelectedAddress(addr || null);
            }}
          >
            {mockAddresses.map((address) => (
              <div key={address.id} className="flex items-start gap-3 border rounded-lg p-3">
                <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
                <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                  <p className="font-medium">{address.label}</p>
                  <p className="text-sm text-gray-600">
                    {address.street}, {address.number}
                    {address.complement && ` - ${address.complement}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    {address.neighborhood} - {address.city}/{address.state}
                  </p>
                </Label>
              </div>
            ))}
          </RadioGroup>
          <DialogFooter>
            <Button onClick={() => setShowAddressDialog(false)}>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Selecionar forma de pagamento</DialogTitle>
          </DialogHeader>
          <RadioGroup
            value={selectedPayment?.id}
            onValueChange={(value) => {
              const payment = mockPaymentMethods.find((p) => p.id === value);
              setSelectedPayment(payment || null);
            }}
          >
            {mockPaymentMethods.map((payment) => (
              <div key={payment.id} className="flex items-start gap-3 border rounded-lg p-3">
                <RadioGroupItem value={payment.id} id={payment.id} className="mt-1" />
                <Label htmlFor={payment.id} className="flex-1 cursor-pointer">
                  <p className="font-medium">{payment.label}</p>
                  {payment.cardNumber && (
                    <p className="text-sm text-gray-600">{payment.cardNumber}</p>
                  )}
                </Label>
              </div>
            ))}
          </RadioGroup>
          <DialogFooter>
            <Button onClick={() => setShowPaymentDialog(false)}>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
