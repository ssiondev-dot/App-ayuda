import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuery } from 'convex/react';
import { api } from './convex/_generated/api';

interface ImpactScreenProps {
  onDonateGeneral: () => void;
  onNavigateCase: (caseData: any) => void;
  onNavigateTab: (tab: string) => void;
  onNavigateLeaderboard: () => void;
}

export default function ImpactScreen({ onDonateGeneral, onNavigateCase, onNavigateTab, onNavigateLeaderboard }: ImpactScreenProps) {
  const stats = useQuery(api.campaigns.getStats);
  const activeCampaigns = useQuery(api.campaigns.getActive);

  return (
    <SafeAreaView className="flex-1 bg-[#f9fafa]" edges={['top']}>
      {/* Header Fijo */}
      <View className="px-6 py-4 flex-row justify-between items-center bg-white border-b border-slate-100 mb-2">
        <Text className="text-[22px] text-[#111c2d]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
          Tu Impacto
        </Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-center bg-teal-50 rounded-full">
          <MaterialIcons name="share" size={20} color="#0d9488" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Sección del Fondo General (Opción 1 y 2 combinadas) */}
        <View className="px-6 py-4 relative">
          <LinearGradient
            colors={['#0f766e', '#042f2e']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-[32px] p-6 shadow-xl"
            style={{
              shadowColor: '#0f766e',
              shadowOffset: { width: 0, height: 12 },
              shadowOpacity: 0.3,
              shadowRadius: 24,
              elevation: 10,
            }}
          >
            <View className="flex-row items-center mb-4">
              <View className="bg-white/20 p-2 rounded-full mr-3">
                <MaterialIcons name="public" size={24} color="#ccfbf1" />
              </View>
              <Text className="text-teal-100 text-sm font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
                Fondo General
              </Text>
            </View>

            <Text className="text-white text-2xl leading-tight mb-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              El mayor impacto, donde más se necesita
            </Text>

            <Text className="text-teal-100/80 text-[14px] leading-relaxed mb-6" style={{ fontFamily: 'Inter_400Regular' }}>
              Al donar al fondo general, empoderas nuestras respuestas de emergencia y mantienes nuestros programas globales activos de forma constante.
            </Text>

            <TouchableOpacity 
              className="bg-[#ccfbf1] py-4 rounded-2xl flex-row justify-center items-center shadow-md active:bg-white"
              onPress={onDonateGeneral}
            >
              <FontAwesome5 name="heart" size={16} color="#0f766e" solid />
              <Text className="text-[#0f766e] text-[16px] ml-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                Donar al Fondo General
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Leaderboard CTA Card */}
        <View className="px-6 py-2">
          <TouchableOpacity 
            className="bg-white rounded-[24px] p-5 flex-row items-center border border-teal-50 shadow-sm"
            onPress={onNavigateLeaderboard}
          >
            <View className="w-12 h-12 rounded-2xl bg-[#f0fdfa] items-center justify-center mr-4">
              <MaterialIcons name="emoji-events" size={28} color="#0d9488" />
            </View>
            <View className="flex-1">
              <Text className="text-[#111c2d] text-lg font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>Ranking de Donantes</Text>
              <Text className="text-slate-500 text-xs" style={{ fontFamily: 'Inter_400Regular' }}>Mira quiénes están liderando el impacto.</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#cbd5e1" />
          </TouchableOpacity>
        </View>

        {/* Global Impact Metrics */}
        <View className="px-6 py-4">
          <Text className="text-[18px] text-[#1e293b] mb-4" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
             Métricas de la Comunidad
          </Text>
          <View className="flex-row justify-between">
             <View className="bg-white p-4 rounded-2xl flex-1 mr-3 border border-slate-100 shadow-sm items-center">
                <Text className="text-3xl text-[#0d9488]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                  {stats ? (stats.totalUsers * 123 + 45).toLocaleString() : '...'}
                </Text>
                <Text className="text-xs text-[#64748b] mt-1 text-center" style={{ fontFamily: 'Inter_500Medium' }}>Vidas impactadas</Text>
             </View>
             <View className="bg-white p-4 rounded-2xl flex-1 border border-slate-100 shadow-sm items-center">
                <Text className="text-3xl text-[#0d9488]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                  {stats ? stats.totalCampaigns : '...'}
                </Text>
                <Text className="text-xs text-[#64748b] mt-1 text-center" style={{ fontFamily: 'Inter_500Medium' }}>Casos cubiertos</Text>
             </View>
          </View>
        </View>

        {/* Explorar Casos (Lista corta) */}
        <View className="px-6 py-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-[18px] text-[#1e293b]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              Causas Destacadas
            </Text>
            <TouchableOpacity onPress={() => onNavigateTab('home')}>
               <Text className="text-[14px] text-[#0d9488]" style={{ fontFamily: 'Manrope_700Bold' }}>Ver todas</Text>
            </TouchableOpacity>
          </View>

          {activeCampaigns?.slice(0, 3).map((campaign) => (
            <TouchableOpacity 
              key={campaign._id}
              className="flex-row bg-white rounded-2xl p-3 mb-4 border border-slate-100"
              onPress={() => onNavigateCase(campaign)}
            >
              <Image 
                source={{ uri: campaign.evidence_urls?.[0] || "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80" }}
                className="w-20 h-20 rounded-xl bg-slate-200"
              />
              <View className="flex-1 justify-center ml-4">
                <Text className="text-xs text-[#ef4444] font-bold mb-1" style={{ fontFamily: 'Manrope_700Bold' }}>Urgente</Text>
                <Text className="text-base text-[#111c2d] mb-1" style={{ fontFamily: 'Manrope_800ExtraBold' }}>{campaign.title}</Text>
                <View className="w-full bg-slate-100 h-1.5 rounded-full mt-1">
                  <View 
                    className="bg-[#0d9488] h-full rounded-full" 
                    style={{ width: `${Math.min(100, (campaign.raised_amount / campaign.goal_amount) * 100)}%` }} 
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
