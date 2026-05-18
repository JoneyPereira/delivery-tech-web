import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import Restaurant from './pages/Restaurant';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderProcessing from './pages/OrderProcessing';
import OrderTracking from './pages/OrderTracking';
import OrderRating from './pages/OrderRating';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/restaurant/:id',
    Component: Restaurant,
  },
  {
    path: '/cart',
    Component: Cart,
  },
  {
    path: '/checkout',
    Component: Checkout,
  },
  {
    path: '/order-processing',
    Component: OrderProcessing,
  },
  {
    path: '/order-tracking',
    Component: OrderTracking,
  },
  {
    path: '/order-rating',
    Component: OrderRating,
  },
]);
