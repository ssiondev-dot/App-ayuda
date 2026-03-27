import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Platform, Alert, ActivityIndicator } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMutation } from 'convex/react';
import { api } from './convex/_generated/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface RegisterScreenProps {
  onBack: () => void;
  onRegister: (userId: string) => void;
}

export default function RegisterScreen({ onBack, onRegister }: RegisterScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  
  const registerOrLogin = useMutation(api.users.registerOrLogin);

  const handleRegister = async () => {
    if (!name || !email) {
      Alert.alert('Error', 'Por favor llena el nombre completo y el correo');
      return;
    }
    try {
      setLoading(true);
      // Guardar en Base de Datos de Convex
      const userId = await registerOrLogin({ name, email });
      // Guardar el ID en la memoria local del teléfono
      await AsyncStorage.setItem('userId', userId);
      onRegister(userId);
    } catch (e) {
      Alert.alert('Error', 'Hubo un error de conexión con la nube');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f0f8f8]">
      {/* Header */}
      <View className="flex-row items-center px-6 py-4">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 items-center justify-center -ml-2">
          <MaterialIcons name="arrow-back" size={24} color="#111c2d" />
        </TouchableOpacity>
        <Text className="text-xl text-[#111c2d] ml-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
          Registro
        </Text>
      </View>

      <KeyboardAwareScrollView 
        className="flex-1 px-6 pt-4" 
        showsVerticalScrollIndicator={false} 
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
        enableOnAndroid={true}
        extraScrollHeight={20}
      >
        <View className="mb-8">
          <Text className="text-3xl text-[#0b3d39] mb-3 leading-tight tracking-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            Únete a The Living Ledger
          </Text>
          <Text className="text-[15px] text-[#475569] leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
            Crea tu cuenta para donar de forma segura, hacer seguimiento a tu impacto y unirte a nuestra comunidad de promotores de cambio.
          </Text>
        </View>

        {/* Formulary */}
        <View className="space-y-4 mb-8">
          <View>
            <Text className="text-xs text-[#0f766e] font-bold mb-1.5 uppercase tracking-widest" style={{ fontFamily: 'Manrope_700Bold' }}>Nombre Completo</Text>
            <View className="bg-white rounded-2xl px-4 h-14 justify-center border border-slate-200">
              <TextInput 
                placeholder="Ej. Julian Thorne"
                placeholderTextColor="#94a3b8"
                className="flex-1 text-[15px] text-[#1e293b]"
                style={{ fontFamily: 'Inter_500Medium' }}
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          <View>
            <Text className="text-xs text-[#0f766e] font-bold mb-1.5 uppercase tracking-widest mt-4" style={{ fontFamily: 'Manrope_700Bold' }}>Correo Electrónico</Text>
            <View className="bg-white rounded-2xl px-4 h-14 justify-center border border-slate-200">
              <TextInput 
                placeholder="tu@correo.com"
                placeholderTextColor="#94a3b8"
                keyboardType="email-address"
                autoCapitalize="none"
                className="flex-1 text-[15px] text-[#1e293b]"
                style={{ fontFamily: 'Inter_500Medium' }}
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          <View>
            <Text className="text-xs text-[#0f766e] font-bold mb-1.5 uppercase tracking-widest mt-4" style={{ fontFamily: 'Manrope_700Bold' }}>Contraseña</Text>
            <View className="bg-white rounded-2xl px-4 h-14 flex-row items-center border border-slate-200">
              <TextInput 
                placeholder="••••••••"
                placeholderTextColor="#94a3b8"
                secureTextEntry
                className="flex-1 text-[15px] text-[#1e293b]"
                style={{ fontFamily: 'Inter_500Medium' }}
              />
              <MaterialIcons name="visibility-off" size={20} color="#94a3b8" />
            </View>
          </View>
        </View>

        {/* Submit */}
        <TouchableOpacity 
          className="w-full overflow-hidden rounded-2xl active:opacity-90 shadow-sm mt-4"
          onPress={handleRegister}
          disabled={loading}
        >
          <LinearGradient
            colors={['#13a89e', '#0f8a82']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="py-4 items-center justify-center flex-row"
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Text className="text-white text-[15px]" style={{ fontFamily: 'Manrope_700Bold' }}>
                  Crear mi cuenta
                </Text>
                <MaterialIcons name="arrow-forward" size={18} color="white" style={{ marginLeft: 8 }} />
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <View className="items-center mt-6">
          <Text className="text-sm text-slate-500" style={{ fontFamily: 'Inter_400Regular' }}>
            ¿Ya tienes una cuenta? <Text className="text-[#13a89e] font-bold" style={{ fontFamily: 'Inter_600SemiBold' }}>Inicia sesión</Text>
          </Text>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
