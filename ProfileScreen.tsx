import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuery, useMutation } from 'convex/react';
import { api } from './convex/_generated/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ProfileScreenProps {
  onNavigateTab: (tab: 'home' | 'impact' | 'profile') => void;
  onCreateCase: () => void;
  onNavigateLeaderboard: () => void;
  onPublishUpdate: (campaign: any) => void;
}

export default function ProfileScreen({ onNavigateTab, onCreateCase, onNavigateLeaderboard, onPublishUpdate }: ProfileScreenProps) {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('userId').then(setUserId);
  }, []);

  const userData = useQuery(api.users.get, userId ? { id: userId as any } : "skip");
  const myCampaigns = useQuery(api.campaigns.getByAuthor, userId ? { author_id: userId as any } : "skip");
  const notifications = useQuery(api.notifications.get, userId ? { user_id: userId as any } : "skip");
  const markRead = useMutation(api.notifications.markRead);

  const hasUnread = notifications?.some(n => !n.is_read);

  return (
    <SafeAreaView className="flex-1 bg-[#f9f9ff]">
      
      {/* TopAppBar (Header) */}
      <View className="flex-row justify-between items-center px-6 py-4 bg-[#f9f9ff] z-10"
        style={{
          shadowColor: '#111c2d',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.05,
          shadowRadius: 10,
          elevation: 2,
        }}
      >
        <View className="flex-row items-center gap-4">
          <TouchableOpacity className="active:scale-95 transition-all p-2 rounded-full">
            <MaterialIcons name="menu" size={24} color="#0f766e" />
          </TouchableOpacity>
          <Text className="text-xl text-[#042f2e] ml-2" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            Mi Perfil
          </Text>
        </View>
        <View className="flex-row items-center">
          <TouchableOpacity className="w-10 h-10 items-center justify-center mr-2">
            <MaterialIcons 
              name={hasUnread ? "notifications-active" : "notifications-none"} 
              size={24} 
              color={hasUnread ? "#0d9488" : "#0f766e"} 
            />
          </TouchableOpacity>
          <TouchableOpacity className="w-10 h-10 rounded-full overflow-hidden border-2 border-white bg-[#d8e3fb]">
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA276_09VtGVowbL7hpx8i9RxP1OOM-ZJVoNHovzdIOh9RUfXonf54gn6MdhWkQXU0W2QMYMmEObKF8jURot25Q4u-cMLFeSqF7C_yxv1eTohhvQ7HtgcDKFWxOBRja3kmikpIpqEDWzPK9jaa5F_d911TnOHw-ySR1bZNroK583tgiFnXu5A-pDzSscwEPnDWg8_9ZEiUbGLNNN_JP093b49W4iZdQtIfWrvNSwdQ82n8U2LKmYHwXuYob5x9HP7qNpnVNayWlYwkH' }} 
              className="w-full h-full"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* Profile Hero Section */}
        <View className="px-6 py-8 items-center md:items-start flex-col">
          <View className="relative mb-6">
            <View className="w-32 h-32 rounded-full bg-[#d8e3fb] overflow-hidden p-1 border-4 border-[#e6fcf5]">
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmcDcHuDRmY9G9Wr7Xk9FTtzIVYMXYtwrCyf4fpf9CPP_cfM9NoqCQzUI4GCXedURRcOAHSVUPOXv30XAnywVNLaRlMv_X9vIVEGEGqeK1Pt9W_1DVbmuBgJuHNaKuZtF3mNPI9SPI6AlirutDb2G4j5tkgyrY47N-ay2HYHBfM1-FYZ-ztZnrqJx56NWpXTnAvgr7ddXH0aR_nar-NMaasToT1A9ZbiXd1BdhgVYVoLLpiurn6Vzh2cB4Ooz-NVpkyHJRLNVS5lXe' }} 
                className="w-full h-full rounded-full"
              />
            </View>
            <TouchableOpacity className="absolute bottom-0 right-0 rounded-full active:scale-90"
              style={{ elevation: 5, shadowColor: '#00685f', shadowOffset: {height:4, width:0}, shadowOpacity:0.3, shadowRadius:5 }}
            >
              <LinearGradient colors={['#00685f', '#008378']} className="w-9 h-9 items-center justify-center rounded-full" start={{x:0,y:0}} end={{x:1,y:1}}>
                <MaterialIcons name="edit" size={18} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
          
          <View className="items-center w-full">
            <Text className="text-3xl text-[#111c2d] mb-1" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              {userData ? userData.name : 'Cargando...'}
            </Text>
            <Text className="text-[#3d4947] font-medium mb-4" style={{ fontFamily: 'Inter_500Medium' }}>
              Donante desde {userData ? new Date(userData._creationTime).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }) : '...'}
            </Text>
            
            <View className="flex-row gap-2 justify-center flex-wrap">
              <View className="px-3 py-1 rounded-full bg-[#89f5e7]">
                <Text className="text-[#00201d] text-[11px] font-bold uppercase tracking-wider" style={{ fontFamily: 'Inter_600SemiBold' }}>Gran Donante</Text>
              </View>
              <View className="px-3 py-1 rounded-full bg-[#ffddb8] ml-2">
                <Text className="text-[#2a1700] text-[11px] font-bold uppercase tracking-wider" style={{ fontFamily: 'Inter_600SemiBold' }}>Promotor</Text>
              </View>
            </View>
          </View>
        </View>

        {/* CTA Section: Start a Campaign */}
        <View className="px-6 mb-12">
          <View className="rounded-[24px] overflow-hidden" style={{ elevation: 15, shadowColor: '#00685f', shadowOffset:{width:0, height:20}, shadowOpacity: 0.2, shadowRadius: 30 }}>
            <LinearGradient colors={['#00685f', '#008378']} className="p-8 relative" start={{x:0,y:0}} end={{x:1,y:1}}>
              <View className="absolute -right-12 -top-12 w-64 h-64 bg-white rounded-full opacity-10 blur-3xl" />
              <View className="absolute -left-12 -bottom-12 w-48 h-48 bg-[#6ffbbe] rounded-full opacity-10 blur-2xl" />
              
              <View className="z-10 flex-col">
                <Text className="text-2xl text-white mb-2" style={{ fontFamily: 'Manrope_700Bold' }}>¿Tienes una causa que necesita apoyo?</Text>
                <Text className="text-[#f4fffc] text-sm leading-relaxed opacity-90 mb-6" style={{ fontFamily: 'Inter_400Regular' }}>
                  Tu voz puede ser el motor del cambio. Comienza una nueva historia y lidera tu propia campaña hoy.
                </Text>
                <TouchableOpacity 
                   className="bg-white px-6 py-4 rounded-2xl flex-row items-center justify-center shadow-lg active:scale-95"
                   onPress={onCreateCase}
                >
                  <MaterialIcons name="add-circle" size={20} color="#00685f" />
                  <Text className="text-[#00685f] ml-2 font-bold tracking-wide text-sm" style={{ fontFamily: 'Manrope_700Bold' }}>
                    Crear Campaña
                  </Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* My Impact Stats */}
        <View className="px-6 mb-12">
          <View className="flex-row items-center mb-6">
            <Text className="text-xs text-[#855300] uppercase tracking-widest mr-3" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              Libro de Impacto
            </Text>
            <View className="flex-1 h-[1px] bg-slate-200" />
          </View>
          
          <View className="flex-row justify-between mb-4">
            <View className="bg-[#f0f3ff] flex-1 mr-2 p-5 rounded-[20px] border-l-4 border-[#00685f]">
              <Text className="text-[10px] text-[#3d4947] font-bold uppercase tracking-tighter mb-1" style={{ fontFamily: 'Inter_600SemiBold' }}>Puntos de Impacto</Text>
              <Text className="text-[26px] text-[#00685f]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>{userData ? userData.impact_points : 0}</Text>
            </View>
            <View className="bg-[#f0f3ff] flex-1 ml-2 p-5 rounded-[20px] border-l-4 border-[#855300]">
              <Text className="text-[10px] text-[#3d4947] font-bold uppercase tracking-tighter mb-1" style={{ fontFamily: 'Inter_600SemiBold' }}>Vidas Tocadas</Text>
              <Text className="text-[26px] text-[#855300]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>24</Text>
            </View>
          </View>

          <View className="bg-[#f0f3ff] w-full p-5 rounded-[20px] border-l-4 border-[#006947]">
            <Text className="text-[10px] text-[#3d4947] font-bold uppercase tracking-tighter mb-1" style={{ fontFamily: 'Inter_600SemiBold' }}>Casos Apoyados</Text>
            <Text className="text-[26px] text-[#006947]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>12</Text>
          </View>

          {/* Ranking Button */}
          <TouchableOpacity 
            className="bg-white mt-6 rounded-[24px] p-5 flex-row items-center border border-teal-50 shadow-sm active:bg-slate-50"
            onPress={onNavigateLeaderboard}
          >
            <View className="w-10 h-10 rounded-xl bg-teal-50 items-center justify-center mr-4">
              <MaterialIcons name="emoji-events" size={24} color="#0d9488" />
            </View>
            <Text className="text-[#111c2d] text-lg font-bold flex-1" style={{ fontFamily: 'Manrope_700Bold' }}>Ranking Global</Text>
            <MaterialIcons name="chevron-right" size={24} color="#cbd5e1" />
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        {notifications && notifications.length > 0 && (
          <View className="px-6 mb-12">
            <View className="flex-row items-center mb-6">
              <Text className="text-xs text-[#0f766e] uppercase tracking-widest mr-3" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
                Notificaciones
              </Text>
              <View className="flex-1 h-[1px] bg-teal-100" />
            </View>
            {notifications.map((notif) => (
              <TouchableOpacity 
                key={notif._id}
                onPress={() => markRead({ notificationId: notif._id })}
                className={`p-4 rounded-2xl mb-3 border ${notif.is_read ? 'bg-white border-slate-100' : 'bg-teal-50 border-teal-100'}`}
              >
                <View className="flex-row items-center">
                  <MaterialIcons 
                    name={notif.type === 'approval' ? 'check-circle' : 'info'} 
                    size={20} 
                    color={notif.type === 'approval' ? '#0d9488' : '#64748b'} 
                  />
                  <View className="ml-3 flex-1">
                    <Text className={`text-sm ${notif.is_read ? 'text-slate-600' : 'text-[#042f2e] font-bold'}`} style={{ fontFamily: 'Manrope_700Bold' }}>
                      {notif.title}
                    </Text>
                    <Text className="text-xs text-slate-500 mt-0.5" style={{ fontFamily: 'Inter_400Regular' }}>
                      {notif.message}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* My Campaigns Section */}
        <View className="px-6 mb-6">
          <View className="flex-row items-center mb-6">
            <Text className="text-xs text-[#855300] uppercase tracking-widest mr-3" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              Mis Historias
            </Text>
            <View className="flex-1 h-[1px] bg-slate-200" />
          </View>

          {!myCampaigns ? (
            <Text className="text-center text-slate-400 py-10" style={{ fontFamily: 'Inter_400Regular' }}>Cargando tus historias...</Text>
          ) : myCampaigns.length === 0 ? (
            <View className="bg-white rounded-[24px] p-8 border border-dashed border-slate-200 items-center justify-center">
              <MaterialIcons name="campaign" size={48} color="#cbd5e1" />
              <Text className="text-slate-400 mt-4 text-center" style={{ fontFamily: 'Inter_400Regular' }}>
                Aún no has creado ninguna campaña.
              </Text>
            </View>
          ) : (
            myCampaigns.map((camp) => {
              const statusColors = {
                pending_review: { bg: '#fffbeb', text: '#b45309', label: 'En Revisión' },
                active: { bg: '#f0fdfa', text: '#0d9488', label: 'Donando' },
                closed: { bg: '#f8fafc', text: '#64748b', label: 'Finalizado' },
              };
              const status = statusColors[camp.status as keyof typeof statusColors] || statusColors.closed;
              
              return (
                <View 
                  key={camp._id}
                  className="bg-white rounded-[24px] p-4 flex-col mb-6 border border-slate-100 shadow-sm"
                  style={{ elevation: 2, shadowColor:'#cbd5e1', shadowOpacity:0.2 }}
                >
                  <View className="relative">
                    <Image 
                      source={{ uri: camp.evidence_urls?.[0] || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80' }} 
                      className="w-full h-40 rounded-xl mb-4"
                      resizeMode="cover"
                    />
                    <View className="absolute top-3 right-3 px-3 py-1 rounded-full shadow-sm" style={{ backgroundColor: status.bg }}>
                      <Text className="text-[10px] font-bold uppercase tracking-wider" style={{ color: status.text, fontFamily: 'Inter_600SemiBold' }}>
                        {status.label}
                      </Text>
                    </View>
                  </View>
                  
                  <View className="flex-1 justify-between">
                    <View>
                      <Text className="text-lg text-[#111c2d] mb-2 leading-tight" style={{ fontFamily: 'Manrope_700Bold' }}>{camp.title}</Text>
                      <Text className="text-sm text-[#3d4947] mb-4" numberOfLines={2} style={{ fontFamily: 'Inter_500Medium' }}>
                        {camp.story}
                      </Text>
                    </View>
                    
                    <View>
                      <View className="flex-row justify-between mb-1.5">
                        <Text className="text-[10px] text-[#3d4947] uppercase font-bold tracking-tighter" style={{ fontFamily: 'Inter_600SemiBold' }}>
                          ${camp.raised_amount.toLocaleString()} de ${camp.goal_amount.toLocaleString()}
                        </Text>
                        <Text className="text-[10px] text-[#00685f] uppercase font-bold tracking-tighter" style={{ fontFamily: 'Inter_600SemiBold' }}>
                          {Math.round((camp.raised_amount / camp.goal_amount) * 100)}%
                        </Text>
                      </View>
                      <View className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <LinearGradient 
                          colors={['#00685f', '#008378']} 
                          style={{ width: `${Math.min(100, (camp.raised_amount / camp.goal_amount) * 100)}%`, height: '100%' }} 
                          start={{x:0,y:0}} end={{x:1,y:1}} 
                        />
                      </View>
                    </View>
                    
                    {camp.status === 'active' && (
                      <TouchableOpacity 
                        className="mt-6 bg-[#f0fdfa] border border-[#ccfbf1] py-3 rounded-xl flex-row items-center justify-center active:bg-[#ccfbf1]"
                        onPress={() => onPublishUpdate(camp)}
                      >
                        <MaterialIcons name="add-a-photo" size={18} color="#0d9488" />
                        <Text className="text-[#0d9488] ml-2 font-bold text-xs" style={{ fontFamily: 'Manrope_700Bold' }}>
                          Publicar Avance
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Bottom NavBar */}
      <View 
        className="absolute bottom-0 w-full bg-white/95 flex-row justify-around items-center pb-8 pt-4 rounded-t-[30px]"
        style={{
          shadowColor: '#111c2d',
          shadowOffset: { width: 0, height: -10 },
          shadowOpacity: 0.04,
          shadowRadius: 20,
          elevation: 15,
        }}
      >
        <TouchableOpacity 
          className="items-center justify-center px-4 py-2"
          onPress={() => onNavigateTab('home')}
        >
          <MaterialIcons name="menu-book" size={24} color="#94a3b8" />
          <Text className="text-[10px] text-[#94a3b8] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            HISTORIAS
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="items-center justify-center px-4 py-2"
          onPress={() => onNavigateTab('impact')}
        >
          <MaterialIcons name="favorite" size={24} color="#94a3b8" />
          <Text className="text-[10px] text-[#94a3b8] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            DONAR
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="items-center justify-center bg-[#f0fdfa] rounded-2xl px-6 py-2"
        >
          <MaterialIcons name="person" size={24} color="#0d9488" />
          <Text className="text-[10px] text-[#0d9488] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            PERFIL
          </Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>

  );
}
