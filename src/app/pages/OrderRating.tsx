import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { useOrder } from '../context/OrderContext';
import { toast } from 'sonner';

export default function OrderRating() {
  const navigate = useNavigate();
  const { currentOrder, clearOrder } = useOrder();
  const [foodRating, setFoodRating] = useState(0);
  const [deliveryRating, setDeliveryRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!currentOrder) {
    navigate('/');
    return null;
  }

  const handleSubmit = () => {
    if (foodRating === 0 || deliveryRating === 0) {
      toast.error('Por favor, avalie a comida e a entrega');
      return;
    }

    // Simular envio da avaliação
    setSubmitted(true);
    
    setTimeout(() => {
      clearOrder();
      navigate('/');
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center">
          <CheckCircle2 className="w-16 h-16 mx-auto text-green-600 mb-4" />
          <h1 className="font-semibold text-2xl mb-2">
            Obrigado pela avaliação!
          </h1>
          <p className="text-gray-600">
            Seu feedback é muito importante para nós.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <h1 className="font-semibold text-xl mb-1">Avaliar pedido</h1>
          <p className="text-sm text-gray-600">Pedido #{currentOrder.id}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {/* Restaurant Info */}
        <Card>
          <CardContent className="p-4">
            <h2 className="font-semibold text-lg mb-1">{currentOrder.restaurantName}</h2>
            <p className="text-sm text-gray-600">
              Pedido entregue em {new Date(currentOrder.placedAt).toLocaleString('pt-BR')}
            </p>
          </CardContent>
        </Card>

        {/* Food Rating */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2 text-center">Como estava a comida?</h3>
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setFoodRating(rating)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 ${
                      rating <= foodRating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            {foodRating > 0 && (
              <p className="text-center text-sm text-gray-600">
                {foodRating === 5 && 'Excelente! 🎉'}
                {foodRating === 4 && 'Muito bom! 😊'}
                {foodRating === 3 && 'Bom 👍'}
                {foodRating === 2 && 'Regular 😐'}
                {foodRating === 1 && 'Ruim 😞'}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Delivery Rating */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-2 text-center">Como foi a entrega?</h3>
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setDeliveryRating(rating)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-10 h-10 ${
                      rating <= deliveryRating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            {deliveryRating > 0 && (
              <p className="text-center text-sm text-gray-600">
                {deliveryRating === 5 && 'Excelente! 🎉'}
                {deliveryRating === 4 && 'Muito bom! 😊'}
                {deliveryRating === 3 && 'Bom 👍'}
                {deliveryRating === 2 && 'Regular 😐'}
                {deliveryRating === 1 && 'Ruim 😞'}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Comment */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Comentário (opcional)</h3>
            <Textarea
              placeholder="Conte-nos mais sobre sua experiência..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => {
              clearOrder();
              navigate('/');
            }}
            className="flex-1"
          >
            Pular
          </Button>
          <Button onClick={handleSubmit} className="flex-1">
            Enviar avaliação
          </Button>
        </div>
      </div>
    </div>
  );
}
