import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface PaymentProcessScreenProps {
  onBack: () => void;
  onSubmit: (amount: number) => void;
  method: 'pagomovil' | 'binance' | null;
}

export default function PaymentProcessScreen({ onBack, onSubmit, method }: PaymentProcessScreenProps) {
  const [reference, setReference] = useState('');
  const [amount, setAmount] = useState('10');

  const isPagoMovil = method === 'pagomovil';

  return (
    <SafeAreaView className="flex-1 bg-[#f9fafa]">
      {/* Header */}
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-slate-100 mb-4 shadow-sm z-10">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 items-center justify-center -ml-2">
          <MaterialIcons name="arrow-back" size={24} color="#111c2d" />
        </TouchableOpacity>
        <Text className="text-lg text-[#111c2d] ml-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
          Realiza tu pago
        </Text>
      </View>

      <KeyboardAwareScrollView 
        className="flex-1 px-6 pt-4" 
        showsVerticalScrollIndicator={false} 
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 60 }}
        enableOnAndroid={true}
        extraScrollHeight={20}
      >
          <Text className="text-[14px] text-slate-500 mb-6 leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
          Realiza el pago exacto a los siguientes datos y luego registra la referencia de tu operación aquí abajo.
        </Text>

        {/* Datos de Pago */}
        <View className="bg-white rounded-3xl p-5 mb-6 border border-slate-200" style={{ shadowColor: '#cbd5e1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 2 }}>
          <View className="flex-row items-center mb-4 pb-4 border-b border-slate-100">
             {isPagoMovil ? (
                <MaterialIcons name="phone-android" size={24} color="#4338ca" />
             ) : (
                <Text className="text-[#f59e0b] text-xl font-bold" style={{ fontFamily: 'Manrope_800ExtraBold' }}>B</Text>
             )}
            <Text className="text-[15px] font-bold ml-2 text-[#1e293b]" style={{ fontFamily: 'Manrope_700Bold' }}>
              Datos de {isPagoMovil ? 'Pago Móvil' : 'Binance Pay'}
            </Text>
          </View>

          {isPagoMovil ? (
            <View className="space-y-4">
              <View>
                <Text className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Teléfono</Text>
                <Text className="text-[16px] text-[#0f766e] font-bold" style={{ fontFamily: 'Inter_600SemiBold' }}>0414-1234567</Text>
              </View>
              <View className="mt-3">
                <Text className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Banco</Text>
                <Text className="text-[16px] text-[#1e293b]" style={{ fontFamily: 'Inter_500Medium' }}>Banesco (0134)</Text>
              </View>
              <View className="mt-3">
                <Text className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Cédula / RIF</Text>
                <Text className="text-[16px] text-[#1e293b]" style={{ fontFamily: 'Inter_500Medium' }}>J-45678912-3</Text>
              </View>
            </View>
          ) : (
            <View className="space-y-4">
              <View>
                <Text className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Pay ID</Text>
                <Text className="text-[16px] text-[#0f766e] font-bold" style={{ fontFamily: 'Inter_600SemiBold' }}>1234567890123</Text>
              </View>
              <View className="mt-3">
                <Text className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Correo (Binance)</Text>
                <Text className="text-[16px] text-[#1e293b]" style={{ fontFamily: 'Inter_500Medium' }}>donaciones@thelivingledger.org</Text>
              </View>
              <View className="mt-3 bg-[#fff7ed] p-3 rounded-xl border border-[#ffedd5]">
                <Text className="text-[12px] text-[#b45309]" style={{ fontFamily: 'Inter_500Medium' }}>Utiliza la red TRC20 o directamente por Binance Pay para evitar comisiones altas.</Text>
              </View>
            </View>
          )}
        </View>

        {/* Input Form */}
        <Text className="text-lg text-[#1e293b] mb-4 ml-1" style={{ fontFamily: 'Manrope_700Bold' }}>
          Verificación
        </Text>

        <View className="mb-4">
          <Text className="text-xs text-[#0f766e] font-bold mb-1.5 uppercase tracking-widest" style={{ fontFamily: 'Manrope_700Bold' }}>Monto a Donar (USD)</Text>
          <View className="bg-white rounded-2xl px-4 h-14 justify-center border border-slate-200">
            <TextInput 
              placeholder="10.00"
              placeholderTextColor="#94a3b8"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              className="flex-1 text-[17px] text-[#0f766e] font-bold"
              style={{ fontFamily: 'Manrope_700Bold' }}
            />
          </View>
        </View>

        <View className="mb-4">
          <Text className="text-xs text-[#0f766e] font-bold mb-1.5 uppercase tracking-widest" style={{ fontFamily: 'Manrope_700Bold' }}>Número de Referencia</Text>
          <View className="bg-white rounded-2xl px-4 h-14 justify-center border border-slate-200 focus:border-[#13a89e]">
            <TextInput 
              placeholder="Ej. 123456"
              placeholderTextColor="#94a3b8"
              keyboardType="number-pad"
              value={reference}
              onChangeText={setReference}
              className="flex-1 text-[15px] text-[#1e293b]"
              style={{ fontFamily: 'Inter_500Medium' }}
            />
          </View>
        </View>

        <TouchableOpacity className="bg-[#f8fafc] rounded-2xl border border-dashed border-slate-300 p-4 items-center justify-center flex-row active:bg-slate-50 mb-8">
          <MaterialIcons name="cloud-upload" size={20} color="#64748b" />
          <Text className="text-[14px] text-[#64748b] ml-2" style={{ fontFamily: 'Inter_500Medium' }}>
            Subir captura de pantalla (opcional)
          </Text>
        </TouchableOpacity>

        {/* Action Button */}
        <TouchableOpacity 
          className={`w-full overflow-hidden rounded-2xl shadow-sm mb-12 ${reference.length < 4 || !amount ? 'opacity-50' : 'active:opacity-90'}`}
          onPress={() => {
            if (reference.length >= 4 && amount) {
              onSubmit(parseFloat(amount));
            }
          }}
          disabled={reference.length < 4 || !amount}
        >
          <LinearGradient
            colors={['#13a89e', '#0f8a82']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="py-4 items-center justify-center flex-row"
          >
            <Text className="text-white text-[15px]" style={{ fontFamily: 'Manrope_700Bold' }}>
              Pago realizado
            </Text>
            <MaterialIcons name="check-circle-outline" size={18} color="white" style={{ marginLeft: 8 }} />
          </LinearGradient>
        </TouchableOpacity>

      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
