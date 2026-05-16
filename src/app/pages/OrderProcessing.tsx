import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { useOrder } from '../context/OrderContext';

export default function OrderProcessing() {
  const navigate = useNavigate();
  const { currentOrder, updateOrderStatus } = useOrder();
  const [status, setStatus] = useState<'processing' | 'success'>('processing');

  useEffect(() => {
    if (!currentOrder) {
      navigate('/');
      return;
    }

    // Simular processamento do pagamento
    const timer = setTimeout(() => {
      setStatus('success');
      updateOrderStatus('confirmed');
      
      // Redirecionar para tracking após 2 segundos
      setTimeout(() => {
        navigate('/order-tracking');
      }, 2000);
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentOrder, navigate, updateOrderStatus]);

  if (!currentOrder) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {status === 'processing' ? (
          <>
            <Loader2 className="w-16 h-16 mx-auto text-blue-600 animate-spin mb-4" />
            <h1 className="font-semibold text-2xl mb-2">
              Processando pagamento
            </h1>
            <p className="text-gray-600">
              Aguarde enquanto confirmamos seu pedido...
            </p>
          </>
        ) : (
          <>
            <CheckCircle2 className="w-16 h-16 mx-auto text-green-600 mb-4" />
            <h1 className="font-semibold text-2xl mb-2">
              Pedido confirmado!
            </h1>
            <p className="text-gray-600">
              Redirecionando para acompanhamento...
            </p>
          </>
        )}
      </div>
    </div>
  );
}
