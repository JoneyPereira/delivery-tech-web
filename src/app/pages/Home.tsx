import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Search, SlidersHorizontal, MapPin, Star, Clock, DollarSign } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { mockRestaurants } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function Home() {
  const navigate = useNavigate();
  const { getItemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDistance, setFilterDistance] = useState<string>('all');
  const [filterRating, setFilterRating] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('relevance');

  const filteredRestaurants = useMemo(() => {
    let filtered = mockRestaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesDistance =
        filterDistance === 'all' || restaurant.distance <= parseFloat(filterDistance);

      const matchesRating =
        filterRating === 'all' || restaurant.rating >= parseFloat(filterRating);

      return matchesSearch && matchesDistance && matchesRating;
    });

    // Ordenar
    if (sortBy === 'distance') {
      filtered.sort((a, b) => a.distance - b.distance);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'deliveryFee') {
      filtered.sort((a, b) => a.deliveryFee - b.deliveryFee);
    }

    return filtered;
  }, [searchQuery, filterDistance, filterRating, sortBy]);

  const cartCount = getItemCount();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-semibold text-xl">Delivery App</h1>
              <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                <MapPin className="w-4 h-4" />
                <span>Rua das Flores, 123</span>
              </div>
            </div>
            {cartCount > 0 && (
              <Button onClick={() => navigate('/cart')} className="relative">
                Ver Carrinho
                <Badge className="ml-2" variant="secondary">
                  {cartCount}
                </Badge>
              </Button>
            )}
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Buscar restaurante, categoria ou prato..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3 overflow-x-auto">
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium">Filtros:</span>
            </div>
            <Select value={filterDistance} onValueChange={setFilterDistance}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Distância" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="2">Até 2 km</SelectItem>
                <SelectItem value="5">Até 5 km</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterRating} onValueChange={setFilterRating}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Avaliação" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="4.5">4.5+ ⭐</SelectItem>
                <SelectItem value="4.7">4.7+ ⭐</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevância</SelectItem>
                <SelectItem value="distance">Distância</SelectItem>
                <SelectItem value="rating">Avaliação</SelectItem>
                <SelectItem value="deliveryFee">Taxa de entrega</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Restaurants List */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="font-semibold text-lg mb-4">
          {filteredRestaurants.length} restaurantes encontrados
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRestaurants.map((restaurant) => (
            <Card
              key={restaurant.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
            >
              <div className="relative h-40 overflow-hidden rounded-t-lg">
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-2 right-2 bg-white text-black">
                  <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                  {restaurant.rating}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-1">{restaurant.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{restaurant.category}</p>
                <div className="flex items-center justify-between text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>R$ {restaurant.deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.distance} km</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {restaurant.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhum restaurante encontrado</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setFilterDistance('all');
                setFilterRating('all');
              }}
              className="mt-4"
            >
              Limpar filtros
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
