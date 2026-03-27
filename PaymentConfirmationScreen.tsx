import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

interface PaymentConfirmationScreenProps {
  onFinish: () => void;
  method: 'pagomovil' | 'binance' | null;
}

export default function PaymentConfirmationScreen({ onFinish, method }: PaymentConfirmationScreenProps) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [status, setStatus] = useState<'waiting' | 'success'>('waiting');

  useEffect(() => {
    if (timeLeft > 0 && status === 'waiting') {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && status === 'waiting') {
      setStatus('success');
    }
  }, [timeLeft, status]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <SafeAreaView className="flex-1 bg-[#00201d]">
      <View className="absolute w-64 h-64 bg-[#13a89e] rounded-full blur-[100px] opacity-20 -top-10 -right-10" />
      
      <View className="flex-1 items-center justify-center px-8">
        {status === 'waiting' ? (
          <>
            <View className="w-32 h-32 bg-[#003833] rounded-full flex items-center justify-center mb-8 shadow-2xl relative">
              <ActivityIndicator size="large" color="#6ffbbe" />
              <View className="absolute inset-0 items-center justify-center">
                <Text className="text-[#6ffbbe] text-xl" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                  {formatTime(timeLeft)}
                </Text>
              </View>
            </View>
            
            <Text className="text-3xl text-white text-center mb-3 leading-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              Confirmando tu pago...
            </Text>
            <Text className="text-[15px] text-[#89f5e7] text-center opacity-80 px-4 leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
              Por favor espere. Estamos verificando tu transacción vía {method === 'pagomovil' ? 'Pago Móvil' : 'Binance Pay'} en nuestro libro mayor.
            </Text>
            
            <View className="mt-12 bg-[#001412] px-6 py-4 rounded-3xl flex-row items-center border border-[#003833]">
              <MaterialIcons name="security" size={20} color="#6ffbbe" />
              <Text className="text-[#6ffbbe] ml-3 text-xs uppercase tracking-widest font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>
                Conexión Encriptada
              </Text>
            </View>
          </>
        ) : (
          <>
            <View className="w-32 h-32 bg-[#6ffbbe] rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-[#6ffbbe]">
              <MaterialIcons name="check" size={64} color="#00201d" />
            </View>
            
            <Text className="text-3xl text-white text-center mb-3 leading-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              ¡Aporte Confirmado!
            </Text>
            <Text className="text-[15px] text-[#89f5e7] text-center opacity-80 px-4 leading-relaxed mb-10" style={{ fontFamily: 'Inter_400Regular' }}>
              Tu donación ha sido procesada y registrada exitosamente. Gracias por catalizar el cambio constructivo.
            </Text>
            
            <TouchableOpacity 
              className="w-full overflow-hidden rounded-2xl active:opacity-90"
              onPress={onFinish}
            >
              <LinearGradient
                colors={['#13a89e', '#0f8a82']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="py-4 items-center justify-center flex-row"
              >
                <Text className="text-white text-[15px]" style={{ fontFamily: 'Manrope_700Bold' }}>
                  Volver al inicio
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
