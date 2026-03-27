import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuery } from 'convex/react';
import { api } from './convex/_generated/api';


const { width } = Dimensions.get('window');

interface CaseDetailsScreenProps {
  onBack: () => void;
  onDonatePress: () => void;
  caseData: {
    _id: string;
    imageUri: string;
    badges: Array<{ text: string; color: string; textColor: string }>;
    title: string;
    description: string;
    raised_amount: number;
    goal_amount: number;
  };
}

export default function CaseDetailsScreen({ onBack, onDonatePress, caseData }: CaseDetailsScreenProps) {
  const updates = useQuery(api.updates.getByCampaign, { campaign_id: caseData._id as any });

  return (
    <SafeAreaView className="flex-1 bg-[#f9fafa]">
      
      {/* 1. Header */}
      <View className="flex-row justify-between items-center px-5 py-4 bg-[#f9fafa] z-10">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 items-center justify-center">
          <MaterialIcons name="arrow-back" size={24} color="#334155" />
        </TouchableOpacity>
        <Text className="text-lg text-[#111c2d]" style={{ fontFamily: 'Manrope_700Bold' }}>
          The Living Ledger
        </Text>
        <View className="flex-row items-center">
          <TouchableOpacity className="mr-3 w-8 h-8 items-center justify-center">
            <MaterialIcons name="share" size={20} color="#334155" />
          </TouchableOpacity>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/150?img=11' }} 
            className="w-8 h-8 rounded-full bg-slate-200"
          />
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* 2. Hero Image con burbuja decorativa */}
        <View className="relative w-full px-5 mt-2 mb-6">
          <View className="absolute right-0 top-10 w-32 h-32 bg-[#c0f5f0] rounded-full opacity-60 blur-2xl" />
          <Image 
            source={{ uri: caseData.imageUri }} 
            className="w-full h-56 rounded-[28px]"
            resizeMode="cover"
          />
        </View>

        {/* 3. Stats & Actions */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center mb-5">
            <View className="mr-8">
              <Text className="text-xl text-[#0b3d39]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                ${caseData.raised_amount.toLocaleString()}
              </Text>
              <Text className="text-[9px] text-slate-500 tracking-widest font-bold mt-1" style={{ fontFamily: 'Manrope_700Bold' }}>RECAUDADO</Text>
            </View>
            <View>
              <Text className="text-xl text-[#0b3d39]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                ${caseData.goal_amount.toLocaleString()}
              </Text>
              <Text className="text-[9px] text-slate-500 tracking-widest font-bold mt-1" style={{ fontFamily: 'Manrope_700Bold' }}>META</Text>
            </View>
          </View>

          <View className="flex-row justify-between">
            <TouchableOpacity 
              className="flex-1 flex-row bg-[#13a89e] items-center justify-center py-3.5 rounded-full mr-3 active:opacity-90"
              onPress={onDonatePress}
            >
              <MaterialIcons name="favorite" size={16} color="white" />
              <Text className="text-white text-sm ml-2 font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>Te apoyo</Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-1 flex-row bg-white border border-[#13a89e] items-center justify-center py-3.5 rounded-full ml-3 active:opacity-90 bg-slate-50">
              <MaterialIcons name="notifications" size={16} color="#13a89e" />
              <Text className="text-[#13a89e] text-sm ml-2 font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>Seguir</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 4. Título Principal */}
        <View className="px-6 mb-8 mt-2">
          {caseData.badges && caseData.badges.length > 0 && (
            <View className="self-start px-3 py-1 rounded-full mb-3" style={{ backgroundColor: caseData.badges[0]?.color }}>
              <Text className="text-[10px] font-bold tracking-widest" style={{ color: caseData.badges[0]?.textColor, fontFamily: 'Inter_600SemiBold' }}>
                {caseData.badges[0]?.text.toUpperCase()}
              </Text>
            </View>
          )}
          <Text className="text-3xl text-[#111c2d] leading-tight mb-4" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            {caseData.title}
          </Text>
          <Text className="text-[15px] text-[#475569] leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
            {caseData.description}
          </Text>
        </View>

        {/* 5. Cita "The Mission" */}
        <View className="px-6 bg-white mx-5 rounded-[24px] py-8 mb-6 border border-slate-50" style={{
            shadowColor: '#cbd5e1',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            elevation: 3,
        }}>
          <View className="flex-row items-center mb-6">
            <MaterialIcons name="menu-book" size={22} color="#047857" />
            <Text className="text-xl ml-2 text-[#111c2d]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              La Misión
            </Text>
          </View>

          <View className="flex-row mb-6">
            <View className="w-1 bg-[#10b981] rounded-full mr-4" />
            <Text className="flex-1 text-[15px] italic text-[#334155] leading-relaxed" style={{ fontFamily: 'Inter_500Medium' }}>
              "El mejor momento para plantar un árbol fue hace 20 años. El segundo mejor momento es ahora."
            </Text>
          </View>

          <Text className="text-[14px] text-[#475569] leading-relaxed mb-4" style={{ fontFamily: 'Inter_400Regular' }}>
            El Proyecto Gran Reverdecer es más que un esfuerzo de conservación; es un compromiso con el futuro de nuestro ecosistema. Durante la última década, esta región ha perdido el 40% de su cubierta arbórea nativa debido a la expansión industrial e inducciones climáticas.
          </Text>
          <Text className="text-[14px] text-[#475569] leading-relaxed mb-6" style={{ fontFamily: 'Inter_400Regular' }}>
            Nuestra misión se centra en la obtención de plantones nativos, el empleo de arboristas locales y la instalación de sistemas de riego solares para asegurar una tasa de supervivencia del 95% de cada árbol que plantamos.
          </Text>

          {/* Cards Interiores */}
          <View className="bg-[#fbfafe] p-4 rounded-2xl mb-4">
            <View className="flex-row items-center mb-2">
              <MaterialIcons name="eco" size={16} color="#b45309" />
              <Text className="text-sm font-bold ml-2 text-[#1e293b]" style={{ fontFamily: 'Manrope_700Bold' }}>Especies Nativas</Text>
            </View>
            <Text className="text-[13px] text-[#64748b] leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
              Nos enfocamos en variedades locales de Roble y Arce que son indígenas de la química del suelo local.
            </Text>
          </View>

          <View className="bg-[#fbfafe] p-4 rounded-2xl">
            <View className="flex-row items-center mb-2">
              <MaterialIcons name="groups" size={16} color="#b45309" />
              <Text className="text-sm font-bold ml-2 text-[#1e293b]" style={{ fontFamily: 'Manrope_700Bold' }}>Liderado por la Comunidad</Text>
            </View>
            <Text className="text-[13px] text-[#64748b] leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
              Nos asociamos con escuelas locales y ONGs para proveer educación y empleo local.
            </Text>
          </View>
        </View>

        {/* 6. Global Impact Ledger */}
        <View className="mx-5 bg-[#005a54] rounded-[24px] p-6 mb-8 overflow-hidden">
          {/* Decorative watermark icon */}
          <MaterialIcons name="public" size={150} color="#006962" style={{ position: 'absolute', bottom: -30, right: -30, opacity: 0.5 }} />
          
          <Text className="text-white text-lg mb-3" style={{ fontFamily: 'Manrope_700Bold' }}>
            Libro de Impacto Global
          </Text>
          <Text className="text-[#a7f3d0] text-[13px] leading-relaxed mb-6" style={{ fontFamily: 'Inter_400Regular' }}>
            Este proyecto está respaldado por el fondo colectivo global de The Living Ledger. Contribuciones de todo el mundo se unifican y asignan a casos de impacto como este.
          </Text>
          <View className="h-[1px] bg-[#0f766e] mb-4" />
          <Text className="text-[#a7f3d0] text-[11px] leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
            Todas las asignaciones de fondos son rastreables a través de nuestro libro contable blockchain transparente.
          </Text>
        </View>

        {/* 7. Timeline de Impacto (Updates) */}
        <View className="px-6 mb-12">
          <View className="flex-row items-center mb-8">
            <Text className="text-xs text-[#00685f] uppercase tracking-widest mr-4 font-bold" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              Línea de Tiempo de Impacto
            </Text>
            <View className="flex-1 h-[1px] bg-slate-200" />
          </View>

          {!updates ? (
            <ActivityIndicator color="#00685f" />
          ) : updates.length === 0 ? (
            <View className="bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200 items-center">
              <MaterialIcons name="history" size={32} color="#cbd5e1" />
              <Text className="text-slate-400 text-xs mt-2 text-center" style={{ fontFamily: 'Inter_400Regular' }}>
                Aún no hay actualizaciones públicas para este caso.
              </Text>
            </View>
          ) : (
            updates.map((update, index) => (
              <View key={update._id} className="flex-row mb-8">
                {/* Indicador de Línea */}
                <View className="items-center mr-4">
                  <View className="w-4 h-4 rounded-full bg-[#00685f] border-4 border-[#e6fcf5] z-10" />
                  {index !== updates.length - 1 && (
                    <View className="w-0.5 flex-1 bg-slate-200" />
                  )}
                </View>

                {/* Contenido del Avance */}
                <View className="flex-1 bg-white p-5 rounded-3xl border border-slate-50 shadow-sm" style={{ elevation: 1 }}>
                  <Text className="text-[10px] text-slate-400 uppercase font-bold mb-1" style={{ fontFamily: 'Inter_600SemiBold' }}>
                    {new Date(update._creationTime).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                  </Text>
                  <Text className="text-[16px] text-[#111c2d] mb-2" style={{ fontFamily: 'Manrope_700Bold' }}>
                    {update.title}
                  </Text>
                  <Text className="text-sm text-[#475569] leading-relaxed mb-4" style={{ fontFamily: 'Inter_400Regular' }}>
                    {update.message}
                  </Text>
                  {update.image_url && (
                    <Image source={{ uri: update.image_url }} className="w-full h-40 rounded-2xl" resizeMode="cover" />
                  )}
                </View>
              </View>
            ))
          )}
        </View>

      </ScrollView>

      {/* 5. Barra de Navegación Inferior Estática */}
      <View 
        className="absolute bottom-0 w-full bg-white flex-row justify-center items-center pb-8 pt-6 rounded-t-[40px]"
        style={{
          shadowColor: '#111c2d',
          shadowOffset: { width: 0, height: -10 },
          shadowOpacity: 0.05,
          shadowRadius: 20,
          elevation: 15,
        }}
      >
        <TouchableOpacity className="items-center justify-center w-24 px-4 py-2 bg-[#e6fcf5] rounded-xl flex-row">
          <MaterialIcons name="menu-book" size={24} color="#13a89e" />
          <Text className="text-[9px] text-[#13a89e] ml-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            HISTORIAS
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center justify-center w-20 px-4 py-2">
          <MaterialIcons name="favorite" size={24} color="#9ba3af" />
          <Text className="text-[9px] text-[#9ba3af] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            DONAR
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center justify-center w-20 px-4 py-2">
          <MaterialIcons name="person" size={24} color="#9ba3af" />
          <Text className="text-[9px] text-[#9ba3af] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            PERFIL
          </Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
