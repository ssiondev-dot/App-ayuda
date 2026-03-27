import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useMutation } from 'convex/react';
import { api } from './convex/_generated/api';

interface CreateUpdateScreenProps {
  campaignId: string;
  campaignTitle: string;
  onBack: () => void;
  onFinish: () => void;
}

export default function CreateUpdateScreen({ campaignId, campaignTitle, onBack, onFinish }: CreateUpdateScreenProps) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createUpdate = useMutation(api.updates.create);

  const handleSubmit = async () => {
    if (!title || !message) {
      alert('Por favor completa el título y el mensaje.');
      return;
    }

    setIsSubmitting(true);
    try {
      await createUpdate({
        campaign_id: campaignId as any,
        title,
        message,
        image_url: imageUrl || undefined,
      });
      onFinish();
    } catch (error) {
      console.error('Error al crear actualización:', error);
      alert('Hubo un error al publicar la actualización.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4 flex-row items-center justify-between border-b border-slate-50">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 items-center justify-center rounded-full bg-slate-50">
          <MaterialIcons name="arrow-back" size={24} color="#111c2d" />
        </TouchableOpacity>
        <Text className="text-lg text-[#111c2d]" style={{ fontFamily: 'Manrope_700Bold' }}>Publicar Avance</Text>
        <View className="w-10" />
      </View>

      <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
        <View className="mb-8">
          <Text className="text-xs text-[#00685f] uppercase tracking-widest font-bold mb-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            CAMPAÑA
          </Text>
          <Text className="text-xl text-[#111c2d]" style={{ fontFamily: 'Manrope_700Bold' }}>{campaignTitle}</Text>
        </View>

        <View className="mb-6">
          <Text className="text-sm text-slate-500 mb-2" style={{ fontFamily: 'Inter_500Medium' }}>Título del Avance</Text>
          <TextInput
            className="bg-slate-50 p-4 rounded-2xl text-[#111c2d] border border-slate-100"
            placeholder="Ej: Compra de medicamentos"
            value={title}
            onChangeText={setTitle}
            style={{ fontFamily: 'Inter_400Regular' }}
          />
        </View>

        <View className="mb-6">
          <Text className="text-sm text-slate-500 mb-2" style={{ fontFamily: 'Inter_500Medium' }}>Mensaje / Detalles</Text>
          <TextInput
            className="bg-slate-50 p-4 rounded-2xl text-[#111c2d] border border-slate-100"
            placeholder="Cuéntale a tus donantes sobre este progreso..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            style={{ fontFamily: 'Inter_400Regular' }}
          />
        </View>

        <View className="mb-10">
          <Text className="text-sm text-slate-500 mb-2" style={{ fontFamily: 'Inter_500Medium' }}>URL de Foto de Evidencia (Opcional)</Text>
          <TextInput
            className="bg-slate-50 p-4 rounded-2xl text-[#111c2d] border border-slate-100"
            placeholder="https://..."
            value={imageUrl}
            onChangeText={setImageUrl}
            style={{ fontFamily: 'Inter_400Regular' }}
          />
          <Text className="text-[10px] text-slate-400 mt-2 px-1">
            * En una versión final, aquí podrás subir fotos directamente desde tu galería.
          </Text>
        </View>
        
        {imageUrl ? (
          <View className="mb-10 rounded-3xl overflow-hidden border border-slate-100">
             <Image source={{ uri: imageUrl }} className="w-full h-48" resizeMode="cover" />
          </View>
        ) : null}

        <View className="pb-10">
          <TouchableOpacity 
            className={`py-4 rounded-2xl items-center justify-center shadow-lg ${isSubmitting ? 'bg-slate-300' : 'bg-[#00685f]'}`}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-lg" style={{ fontFamily: 'Manrope_700Bold' }}>
                Publicar Ahora
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
