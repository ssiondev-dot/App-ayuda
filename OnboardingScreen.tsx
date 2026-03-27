import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Transparencia Total',
    description: 'En The Living Ledger garantizamos que el 100% de tu donación llegue directamente a quien más lo necesita, sin comisiones ocultas.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80',
    icon: 'verified',
    color: '#00685f'
  },
  {
    id: '2',
    title: '¿Quiénes Somos?',
    description: 'Somos la primera plataforma de crowdfunding solidario donde donantes y solicitantes se unen. Nuestro plan es digitalizar la ayuda comunitaria, haciéndola ágil, segura y directa.',
    image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&q=80',
    icon: 'groups',
    color: '#855300'
  },
  {
    id: '3',
    title: 'Miles de Vidas Tocadas',
    description: 'Únete a nuestra vibrante comunidad de héroes cotidianos. Explora historias reales, cambia vidas y mira el impacto directo de tu generosidad en cada donación.',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&q=80',
    icon: 'favorite',
    color: '#0d9488'
  }
];

interface OnboardingScreenProps {
  onFinish: () => void;
}

export default function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<any>(null);

  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    } else {
      onFinish();
    }
  };

  const currentSlide = SLIDES[currentIndex];

  return (
    <SafeAreaView className="flex-1 bg-white relative">
      {/* Background Decorator */}
      <View className="absolute top-0 w-full h-80 opacity-10">
        <LinearGradient colors={[currentSlide.color, 'transparent']} className="w-full h-full" start={{x:0, y:0}} end={{x:0, y:1}} />
      </View>

      {/* Botón Saltar en el flujo normal (no absolute) para evitar que se pise con el contenido */}
      <View className="w-full items-end px-6 pt-2 pb-2 z-50">
        <TouchableOpacity onPress={onFinish} className="py-2 px-4 rounded-full bg-slate-100/50">
          <Text className="text-slate-500 font-bold tracking-wider text-xs uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>Saltar</Text>
        </TouchableOpacity>
      </View>

      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        keyExtractor={(item) => item.id}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        contentContainerStyle={{ flexGrow: 1 }}
        renderItem={({ item }) => (
          <View style={{ width, paddingHorizontal: 32 }} className="items-center justify-center flex-1 pt-4 pb-8">
            {/* Imagen Principal Centralizada y con mejor proporción */}
            <View 
              className="w-full aspect-square max-w-[260px] max-h-[260px] rounded-[40px] overflow-hidden mb-8 shadow-sm" 
              style={{ backgroundColor: '#f8fafc', elevation: 10, shadowColor: item.color, shadowOpacity: 0.15, shadowRadius: 30 }}
            >
              <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
              <View className="absolute inset-0 bg-black/10" />
            </View>
            
            <View className="w-16 h-16 rounded-full items-center justify-center mb-6" style={{ backgroundColor: `${item.color}15` }}>
              <MaterialIcons name={item.icon as any} size={32} color={item.color} />
            </View>

            <Text className="text-[28px] text-[#111c2d] text-center mb-4 leading-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              {item.title}
            </Text>
            
            <Text className="text-[15px] text-slate-500 text-center leading-relaxed px-2" style={{ fontFamily: 'Inter_400Regular' }}>
              {item.description}
            </Text>
          </View>
        )}
      />

      <View className="px-6 pb-12 pt-4 flex-col items-center">
        {/* Paginator */}
        <View className="flex-row items-center mb-8 h-4">
          {SLIDES.map((_, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 32, 8],
              extrapolate: 'clamp',
            });

            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });

            const scale = scrollX.interpolate({
              inputRange,
              outputRange: [1, 1, 1],
              extrapolate: 'clamp',
            });

            return (
              <Animated.View
                key={i}
                className="h-2 rounded-full bg-[#0d9488] mx-1"
                style={{ width: dotWidth, opacity, transform: [{ scale }] }}
              />
            );
          })}
        </View>

        {/* Action Button (Transparent Background) */}
        <TouchableOpacity 
          className="w-full rounded-[20px] py-4 items-center justify-center flex-row" 
          style={{ backgroundColor: 'transparent', borderWidth: 2, borderColor: currentSlide.color }}
          onPress={handleNext}
        >
          <Text className="text-lg font-bold" style={{ color: currentSlide.color, fontFamily: 'Manrope_800ExtraBold' }}>
            {currentIndex === SLIDES.length - 1 ? "¡Empezar a Ayudar!" : "Siguiente"}
          </Text>
          {currentIndex !== SLIDES.length - 1 && (
            <MaterialIcons name="arrow-forward" size={20} color={currentSlide.color} style={{ marginLeft: 8 }} />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
