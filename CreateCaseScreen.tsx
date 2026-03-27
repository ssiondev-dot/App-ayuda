import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Image, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useMutation, useQuery } from 'convex/react';
import { api } from './convex/_generated/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

interface CreateCaseScreenProps {
  onBack: () => void;
  onFinish: () => void;
}

export default function CreateCaseScreen({ onBack, onFinish }: CreateCaseScreenProps) {
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  
  const createCampaign = useMutation(api.campaigns.create);
  const generateUploadUrl = useMutation(api.images.generateUploadUrl);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImages([...selectedImages, result.assets[0].uri]);
    }
  };

  const uploadImage = async (uri: string) => {
    // 1. Obtener URL de subida de Convex
    const uploadUrl = await generateUploadUrl();

    // 2. Subir el archivo
    const response = await fetch(uri);
    const blob = await response.blob();
    
    const result = await fetch(uploadUrl, {
      method: "POST",
      headers: { "Content-Type": blob.type },
      body: blob,
    });

    const { storageId } = await result.json();
    return storageId;
  };

  const handleNext = async () => {
    if (step < 3) {
      if (step === 1 && (!title || !amount || !category)) {
        Alert.alert('Incompleto', 'Por favor selecciona la meta, el título y la categoría.');
        return;
      }
      if (step === 2 && !story) {
        Alert.alert('Incompleto', 'Por favor cuéntanos un poco de tu historia.');
        return;
      }
      setStep(step + 1);
    } else {
      try {
        setLoading(true);
        // Recuperar ID del usuario logueado
        const userId = await AsyncStorage.getItem('userId');
        if (!userId) {
          Alert.alert('Error', 'No estás registrado. Ve al perfil para crear tu cuenta primero.');
          setLoading(false);
          return;
        }

        // 2. Subir imágenes a Convex Storage
        const storageIds = await Promise.all(
          selectedImages.map(uri => uploadImage(uri))
        );

        // 3. Subir campaña a Convex con las IDs de almacenamiento reales
        await createCampaign({
          author_id: userId as any,
          title,
          story,
          category,
          goal_amount: parseFloat(amount) || 0,
          evidence_urls: storageIds.length > 0 ? storageIds : [
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80"
          ] 
        });

        setLoading(false);
        setStep(4);
      } catch (error) {
        Alert.alert('Error', 'No se pudo guardar la campaña en la nube.');
        setLoading(false);
      }
    }
  };

  const renderStepIndicator = () => (
    <View className="flex-row items-center justify-between px-8 mb-6 mt-4">
      {[1, 2, 3].map((num) => (
        <React.Fragment key={num}>
          <View 
            className={`w-10 h-10 rounded-full items-center justify-center ${step >= num ? 'bg-[#0f766e]' : 'bg-[#e2e8f0]'}`}
          >
            <Text className={`font-bold ${step >= num ? 'text-white' : 'text-slate-400'}`} style={{ fontFamily: 'Manrope_700Bold' }}>
              {num}
            </Text>
          </View>
          {num < 3 && (
            <View className={`flex-1 h-1 mx-2 rounded-full ${step > num ? 'bg-[#0f766e]' : 'bg-[#e2e8f0]'}`} />
          )}
        </React.Fragment>
      ))}
    </View>
  );

  if (step === 4) {
    return (
      <SafeAreaView className="flex-1 bg-[#0f766e]">
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-24 h-24 bg-white/20 rounded-full items-center justify-center mb-6">
            <MaterialIcons name="check-circle" size={64} color="white" />
          </View>
          <Text className="text-3xl text-white text-center mb-4 leading-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            ¡Campaña bajo revisión!
          </Text>
          <Text className="text-teal-100 text-center text-base mb-12 px-4 leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
            Nuestro equipo médico verificará tus documentos en las próximas 24 horas. Recibirás una notificación cuando tu caso esté activo en la plataforma.
          </Text>
          <TouchableOpacity 
            className="w-full bg-white py-4 rounded-2xl items-center shadow-lg active:scale-95"
            onPress={onFinish}
          >
            <Text className="text-[#0f766e] text-lg" style={{ fontFamily: 'Manrope_800ExtraBold' }}>Entendido</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#f9fafa]" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-slate-100 relative">
        <TouchableOpacity onPress={step === 1 ? onBack : () => setStep(step - 1)} className="w-10 h-10 items-center justify-center -ml-2 z-10">
          <MaterialIcons name="arrow-back" size={24} color="#111c2d" />
        </TouchableOpacity>
        <Text className="text-lg text-[#111c2d] ml-2 absolute w-full text-center" style={{ fontFamily: 'Manrope_800ExtraBold', left: 24 }}>
          {step === 1 ? 'Lo Básico' : step === 2 ? 'Tu Historia' : 'Evidencias'}
        </Text>
      </View>

      <KeyboardAwareScrollView 
        className="flex-1" 
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
        enableOnAndroid={true}
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {renderStepIndicator()}

        <View className="px-6">
          {step === 1 && (
            <View>
              <Text className="text-[28px] text-[#111c2d] leading-tight mb-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                ¿Para qué necesitas los fondos?
              </Text>
              <Text className="text-slate-500 mb-8" style={{ fontFamily: 'Inter_400Regular' }}>
                Un título claro y una meta realista atraen más donantes.
              </Text>

              <Text className="text-sm text-[#111c2d] ml-1 mb-2 uppercase tracking-wide" style={{ fontFamily: 'Manrope_700Bold' }}>Título de la Campaña</Text>
              <TextInput 
                className="bg-white px-5 py-4 rounded-2xl text-base text-[#1e293b] mb-6 border border-slate-200"
                placeholder="Ej. Operación de Rodilla para mi Abuela"
                placeholderTextColor="#94a3b8"
                style={{ fontFamily: 'Inter_500Medium' }}
                value={title}
                onChangeText={setTitle}
              />

              <Text className="text-sm text-[#111c2d] ml-1 mb-2 uppercase tracking-wide" style={{ fontFamily: 'Manrope_700Bold' }}>Meta de Recaudación (USD)</Text>
              <View className="relative justify-center mb-6">
                <Text className="absolute left-5 text-xl text-[#0d9488] z-10" style={{ fontFamily: 'Manrope_800ExtraBold' }}>$</Text>
                <TextInput 
                  className="bg-white pl-10 pr-5 py-4 rounded-2xl text-xl text-[#1e293b] border border-slate-200"
                  placeholder="0.00"
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                  style={{ fontFamily: 'Manrope_800ExtraBold' }}
                  value={amount}
                  onChangeText={setAmount}
                />
              </View>

              <Text className="text-sm text-[#111c2d] ml-1 mb-2 uppercase tracking-wide" style={{ fontFamily: 'Manrope_700Bold' }}>Categoría Principal</Text>
              <View className="flex-row flex-wrap gap-3">
                {['Médico', 'Emergencia', 'Alimentos', 'Comunidad'].map((cat) => (
                  <TouchableOpacity 
                    key={cat}
                    onPress={() => setCategory(cat)}
                    className={`px-4 py-3 rounded-xl border ${category === cat ? 'bg-[#e6fcf5] border-[#0d9488]' : 'bg-white border-slate-200'}`}
                  >
                    <Text className={category === cat ? 'text-[#0d9488] font-bold' : 'text-slate-600'} style={{ fontFamily: 'Manrope_700Bold' }}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {step === 2 && (
            <View>
              <Text className="text-[28px] text-[#111c2d] leading-tight mb-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                Cuenta tu Historia
              </Text>
              <Text className="text-slate-500 mb-8" style={{ fontFamily: 'Inter_400Regular' }}>
                Sé transparente y detallado. Explica exactamente en qué se usará el dinero.
              </Text>

              <TextInput 
                className="bg-white px-5 py-5 rounded-3xl text-[15px] text-[#1e293b] mb-6 border border-slate-200"
                placeholder="Hola, me llamo... y necesito ayuda para..."
                placeholderTextColor="#94a3b8"
                style={{ fontFamily: 'Inter_400Regular', textAlignVertical: 'top', minHeight: 180 }}
                multiline
                numberOfLines={8}
                value={story}
                onChangeText={setStory}
              />

              <View className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex-row">
                <MaterialIcons name="lightbulb-outline" size={24} color="#d97706" />
                <View className="flex-1 ml-3">
                  <Text className="text-amber-800 text-sm font-bold mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Tip para el éxito</Text>
                  <Text className="text-amber-700/80 text-xs leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>Menciona nombres reales, la condición exacta y desglosa el presupuesto (ej. $500 medicinas, $1000 clínica).</Text>
                </View>
              </View>
            </View>
          )}

          {step === 3 && (
            <View>
              <Text className="text-[28px] text-[#111c2d] leading-tight mb-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                Añade Evidencias
              </Text>
              <Text className="text-slate-500 mb-8" style={{ fontFamily: 'Inter_400Regular' }}>
                Los casos con informes médicos o recibos reales reciben un 80% más de donaciones.
              </Text>

              <Text className="text-sm text-[#111c2d] ml-1 mb-2 uppercase tracking-wide" style={{ fontFamily: 'Manrope_700Bold' }}>Foto Principal (Obligatorio)</Text>
              <TouchableOpacity 
                className="bg-slate-100 h-40 rounded-3xl mb-6 items-center justify-center border-2 border-dashed border-slate-300 active:bg-slate-200 overflow-hidden"
                onPress={pickImage}
              >
                {selectedImages.length > 0 ? (
                  <Image source={{ uri: selectedImages[0] }} className="w-full h-full" />
                ) : (
                  <>
                    <MaterialIcons name="add-a-photo" size={32} color="#94a3b8" />
                    <Text className="text-slate-500 mt-2 font-medium" style={{ fontFamily: 'Inter_500Medium' }}>Toca para subir una foto</Text>
                  </>
                )}
              </TouchableOpacity>

              <Text className="text-sm text-[#111c2d] ml-1 mb-2 uppercase tracking-wide" style={{ fontFamily: 'Manrope_700Bold' }}>Documentos de Respaldo</Text>
              <TouchableOpacity className="bg-white p-4 rounded-2xl flex-row items-center border border-slate-200 mb-4 active:bg-slate-50">
                <View className="w-12 h-12 bg-blue-50 rounded-xl items-center justify-center mr-4">
                  <MaterialIcons name="medical-services" size={24} color="#3b82f6" />
                </View>
                <View className="flex-1">
                  <Text className="text-[#1e293b] font-bold mb-0.5" style={{ fontFamily: 'Manrope_700Bold' }}>Informe Médico</Text>
                  <Text className="text-xs text-slate-500" style={{ fontFamily: 'Inter_400Regular' }}>PDF, JPG o PNG</Text>
                </View>
                <MaterialIcons name="add-circle-outline" size={24} color="#0d9488" />
              </TouchableOpacity>

              <TouchableOpacity className="bg-white p-4 rounded-2xl flex-row items-center border border-slate-200 active:bg-slate-50">
                <View className="w-12 h-12 bg-purple-50 rounded-xl items-center justify-center mr-4">
                  <MaterialIcons name="badge" size={24} color="#a855f7" />
                </View>
                <View className="flex-1">
                  <Text className="text-[#1e293b] font-bold mb-0.5" style={{ fontFamily: 'Manrope_700Bold' }}>Cédula de Identidad</Text>
                  <Text className="text-xs text-slate-500" style={{ fontFamily: 'Inter_400Regular' }}>De la persona o responsable</Text>
                </View>
                <MaterialIcons name="add-circle-outline" size={24} color="#0d9488" />
              </TouchableOpacity>

            </View>
          )}
        </View>

      </KeyboardAwareScrollView>

      {/* Fixed Bottom Action */}
      <View className="px-6 py-4 bg-white border-t border-slate-100 pb-8">
        <TouchableOpacity 
          className="w-full rounded-2xl overflow-hidden shadow-lg"
          style={{ shadowColor: '#0f766e', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, elevation: 5 }}
          onPress={handleNext}
          disabled={loading}
        >
          <LinearGradient colors={['#0d9488', '#0f766e']} className="py-4 items-center justify-center flex-row" start={{x:0,y:0}} end={{x:1,y:1}}>
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Text className="text-white text-[17px] mr-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                  {step === 3 ? 'Enviar para Revisión' : 'Siguiente Paso'}
                </Text>
                <MaterialIcons name={step === 3 ? "send" : "arrow-forward"} size={20} color="white" />
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
