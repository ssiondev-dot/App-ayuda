import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

interface PaymentMethodsScreenProps {
  onBack: () => void;
  onSelectMethod: (method: 'pagomovil' | 'binance') => void;
  caseData?: any;
}

export default function PaymentMethodsScreen({ onBack, onSelectMethod, caseData }: PaymentMethodsScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-[#f9fafa]">
      {/* Header */}
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-slate-100 mb-6">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 items-center justify-center -ml-2">
          <MaterialIcons name="arrow-back" size={24} color="#111c2d" />
        </TouchableOpacity>
        <Text className="text-lg text-[#111c2d] ml-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
          Selecciona tu pago
        </Text>
      </View>

      <ScrollView className="flex-1 px-6">
        {/* Sumario Corto de la Donación */}
        <View className="bg-[#e6fcf5] rounded-3xl p-5 mb-8 border border-[#c6f6e8]">
          <Text className="text-xs text-[#0f766e] font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Apoyando a</Text>
          <Text className="text-lg text-[#042f2e] leading-tight mb-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            {caseData?.title || 'Fondo General de Ayuda'}
          </Text>
          <Text className="text-[13px] text-[#0f766e] opacity-80" style={{ fontFamily: 'Inter_500Medium' }}>
            Tu donación es 100% segura y verificada.
          </Text>
        </View>

        <Text className="text-lg text-[#1e293b] mb-4 ml-1" style={{ fontFamily: 'Manrope_700Bold' }}>
          Métodos Disponibles
        </Text>

        {/* Pago Móvil Option */}
        <TouchableOpacity 
          className="bg-white rounded-3xl p-4 flex-row items-center mb-4 border border-slate-100 active:bg-slate-50"
          style={{ shadowColor: '#cbd5e1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 2 }}
          onPress={() => onSelectMethod('pagomovil')}
        >
          <View className="w-16 h-16 bg-[#f0f3ff] rounded-2xl items-center justify-center mr-4">
            <MaterialIcons name="phone-android" size={32} color="#4338ca" />
          </View>
          <View className="flex-1">
            <Text className="text-[17px] text-[#1e293b] mb-0.5" style={{ fontFamily: 'Manrope_800ExtraBold' }}>Pago Móvil</Text>
            <Text className="text-[13px] text-slate-500" style={{ fontFamily: 'Inter_400Regular' }}>Transferencia instantánea en Bs</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#cbd5e1" />
        </TouchableOpacity>

        {/* Binance Option */}
        <TouchableOpacity 
          className="bg-white rounded-3xl p-4 flex-row items-center mb-4 border border-slate-100 active:bg-slate-50"
          style={{ shadowColor: '#cbd5e1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 2 }}
          onPress={() => onSelectMethod('binance')}
        >
          <View className="w-16 h-16 bg-[#fff7ed] rounded-2xl items-center justify-center mr-4">
            <Text className="text-[#f59e0b] text-[28px] font-bold" style={{ fontFamily: 'Manrope_800ExtraBold' }}>B</Text>
          </View>
          <View className="flex-1">
            <Text className="text-[17px] text-[#1e293b] mb-0.5" style={{ fontFamily: 'Manrope_800ExtraBold' }}>Binance Pay</Text>
            <Text className="text-[13px] text-slate-500" style={{ fontFamily: 'Inter_400Regular' }}>Criptomonedas (USDT, BUSD)</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#cbd5e1" />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
