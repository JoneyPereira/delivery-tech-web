import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Star, Clock, DollarSign, MapPin, ShoppingCart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { mockRestaurants, mockMenuItems, MenuItem } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';

export default function Restaurant() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, getItemCount, restaurantId } = useCart();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [itemNotes, setItemNotes] = useState('');

  const restaurant = mockRestaurants.find((r) => r.id === id);
  const menuItems = id ? mockMenuItems[id] || [] : [];

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Restaurante não encontrado</p>
      </div>
    );
  }

  // Agrupar itens por categoria
  const categories = Array.from(new Set(menuItems.map((item) => item.category)));

  const handleAddToCart = () => {
    if (!selectedItem) return;

    const success = addItem(selectedItem, itemNotes || undefined);
    
    if (!success) {
      toast.error('Você já tem itens de outro restaurante no carrinho. Deseja limpar o carrinho?', {
        action: {
          label: 'Ver Carrinho',
          onClick: () => navigate('/cart'),
        },
      });
    } else {
      toast.success(`${selectedItem.name} adicionado ao carrinho!`);
      setSelectedItem(null);
      setItemNotes('');
    }
  };

  const cartCount = getItemCount();
  const isFromSameRestaurant = !restaurantId || restaurantId === id;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="relative h-48 bg-gray-200">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-4 left-4"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      {/* Restaurant Info */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="font-semibold text-2xl mb-2">{restaurant.name}</h1>
          <p className="text-gray-600 mb-3">{restaurant.category}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{restaurant.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span>R$ {restaurant.deliveryFee.toFixed(2)} entrega</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{restaurant.distance} km</span>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            {restaurant.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Tabs defaultValue={categories[0]} className="w-full">
          <TabsList className="w-full justify-start overflow-x-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-6">
              <div className="grid gap-4">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <Card
                      key={item.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => setSelectedItem(item)}
                    >
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-600 mb-3">
                              {item.description}
                            </p>
                            <p className="font-semibold text-green-600">
                              R$ {item.price.toFixed(2)}
                            </p>
                          </div>
                          <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Add Item Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedItem?.name}</DialogTitle>
          </DialogHeader>
          <div>
            <div className="w-full h-48 rounded-lg overflow-hidden bg-gray-100 mb-4">
              <img
                src={selectedItem?.image}
                alt={selectedItem?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-gray-600 mb-4">{selectedItem?.description}</p>
            <p className="font-semibold text-xl text-green-600 mb-4">
              R$ {selectedItem?.price.toFixed(2)}
            </p>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Observações (opcional)
              </label>
              <Textarea
                placeholder="Ex: Sem cebola, bem passado..."
                value={itemNotes}
                onChange={(e) => setItemNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedItem(null)}>
              Cancelar
            </Button>
            <Button onClick={handleAddToCart}>Adicionar ao carrinho</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cart Button (Fixed) */}
      {cartCount > 0 && isFromSameRestaurant && (
        <div className="fixed bottom-4 left-0 right-0 px-4 max-w-7xl mx-auto">
          <Button
            onClick={() => navigate('/cart')}
            className="w-full shadow-lg"
            size="lg"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Ver Carrinho ({cartCount} {cartCount === 1 ? 'item' : 'itens'})
          </Button>
        </div>
      )}
    </div>
  );
}
