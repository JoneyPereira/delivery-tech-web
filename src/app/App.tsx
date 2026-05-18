import { RouterProvider } from 'react-router';
import { Toaster } from './components/ui/sonner';
import { CartProvider } from './context/CartContext';
import { OrderProvider } from './context/OrderContext';
import { router } from './routes';

export default function App() {
  return (
    <CartProvider>
      <OrderProvider>
        <RouterProvider router={router} />
        <Toaster />
      </OrderProvider>
    </CartProvider>
  );
}
