import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle2, Circle, Clock, MapPin, Phone, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { useOrder, OrderStatus } from '../context/OrderContext';

const statusSteps: { status: OrderStatus; label: string }[] = [
  { status: 'confirmed', label: 'Pedido confirmado' },
  { status: 'preparing', label: 'Em preparação' },
  { status: 'ready', label: 'Pronto para retirada' },
  { status: 'in_transit', label: 'Saiu para entrega' },
  { status: 'delivered', label: 'Entregue' },
];

export default function OrderTracking() {
  const navigate = useNavigate();
  const { currentOrder, updateOrderStatus } = useOrder();
  const [estimatedMinutes, setEstimatedMinutes] = useState(40);

  useEffect(() => {
    if (!currentOrder) {
      navigate('/');
      return;
    }

    // Simular progressão do status
    const timers: NodeJS.Timeout[] = [];

    if (currentOrder.status === 'confirmed') {
      timers.push(setTimeout(() => updateOrderStatus('preparing'), 5000));
      timers.push(setTimeout(() => updateOrderStatus('ready'), 15000));
      timers.push(setTimeout(() => updateOrderStatus('in_transit'), 25000));
      timers.push(setTimeout(() => updateOrderStatus('delivered'), 35000));
    }

    // Simular countdown do tempo estimado
    const countdownTimer = setInterval(() => {
      setEstimatedMinutes((prev) => Math.max(0, prev - 1));
    }, 60000);

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      clearInterval(countdownTimer);
    };
  }, [currentOrder, navigate, updateOrderStatus]);

  useEffect(() => {
    // Quando o pedido for entregue, navegar para avaliação
    if (currentOrder?.status === 'delivered') {
      setTimeout(() => {
        navigate('/order-rating');
      }, 3000);
    }
  }, [currentOrder?.status, navigate]);

  if (!currentOrder) return null;

  const currentStepIndex = statusSteps.findIndex((s) => s.status === currentOrder.status);
  const isInTransit = currentOrder.status === 'in_transit';

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <h1 className="font-semibold text-xl mb-1">Acompanhar pedido</h1>
          <p className="text-sm text-gray-600">Pedido #{currentOrder.id}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {/* Estimated Time */}
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="w-12 h-12 mx-auto text-blue-600 mb-3" />
            <h2 className="font-semibold text-2xl mb-1">
              {currentOrder.status === 'delivered'
                ? 'Pedido entregue!'
                : `${estimatedMinutes} minutos`}
            </h2>
            <p className="text-gray-600">
              {currentOrder.status === 'delivered'
                ? 'Obrigado por escolher nosso serviço'
                : 'Tempo estimado para entrega'}
            </p>
          </CardContent>
        </Card>

        {/* Status Timeline */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Status do pedido</h3>
            <div className="space-y-6">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;

                return (
                  <div key={step.status} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      {isCompleted ? (
                        <CheckCircle2
                          className={`w-6 h-6 ${
                            isCurrent ? 'text-blue-600' : 'text-green-600'
                          }`}
                        />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-300" />
                      )}
                      {index < statusSteps.length - 1 && (
                        <div
                          className={`w-0.5 h-12 mt-2 ${
                            isCompleted ? 'bg-green-600' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <p
                        className={`font-medium ${
                          isCompleted ? 'text-gray-900' : 'text-gray-400'
                        }`}
                      >
                        {step.label}
                      </p>
                      {isCurrent && (
                        <Badge className="mt-1" variant="secondary">
                          Em andamento
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Map (Simulated when in transit) */}
        {isInTransit && (
          <Card>
            <CardContent className="p-0">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center relative overflow-hidden">
                <MapPin className="w-12 h-12 text-blue-600 animate-pulse" />
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-2 shadow-md">
                  <p className="text-sm font-medium">Entregador a caminho</p>
                  <p className="text-xs text-gray-600">2,3 km de distância</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Delivery Info */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Informações da entrega</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Endereço</p>
                  <p className="text-gray-600">
                    {currentOrder.address.street}, {currentOrder.address.number}
                  </p>
                  <p className="text-gray-600">
                    {currentOrder.address.neighborhood} - {currentOrder.address.city}
                  </p>
                </div>
              </div>
              {isInTransit && (
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Contato do entregador</p>
                    <p className="text-gray-600">(11) 98765-4321</p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Order Details */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Detalhes do pedido</h3>
            <div className="space-y-2">
              {currentOrder.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <Separator className="my-3" />
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>R$ {currentOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Taxa de entrega</span>
                  <span>R$ {currentOrder.deliveryFee.toFixed(2)}</span>
                </div>
                {currentOrder.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Desconto</span>
                    <span>- R$ {currentOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>R$ {currentOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {currentOrder.status === 'delivered' && (
          <Button onClick={() => navigate('/order-rating')} className="w-full" size="lg">
            <Star className="w-5 h-5 mr-2" />
            Avaliar pedido
          </Button>
        )}
      </div>
    </div>
  );
}
