import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useQuery } from 'convex/react';
import { api } from './convex/_generated/api';

const { width } = Dimensions.get('window');

interface LeaderboardScreenProps {
  onBack: () => void;
  userId?: string | null;
}

export default function LeaderboardScreen({ onBack, userId }: LeaderboardScreenProps) {
  const topDonors = useQuery(api.users.getTopDonors, { limit: 10 });
  const currentUser = useQuery(api.users.get, userId ? { id: userId as any } : "skip");

  // Encontrar el rango del usuario actual (simulado si no está en el top 10)
  const myRank = topDonors?.findIndex(u => u._id === userId) !== -1 
    ? (topDonors?.findIndex(u => u._id === userId) ?? -1) + 1 
    : "10+";

  const renderTopThree = () => {
    if (!topDonors || topDonors.length < 1) return null;
    
    // Reordenar para que el #1 esté en el centro: [2, 1, 3]
    const podium = [];
    if (topDonors[1]) podium.push({ ...topDonors[1], rank: 2 });
    if (topDonors[0]) podium.push({ ...topDonors[0], rank: 1 });
    if (topDonors[2]) podium.push({ ...topDonors[2], rank: 3 });

    return (
      <View className="flex-row items-end justify-center mb-10 pt-4 px-4">
        {podium.map((user, index) => {
          const isFirst = user.rank === 1;
          const isSecond = user.rank === 2;
          const isThird = user.rank === 3;
          
          let medalColor = "#FFD700"; // Gold
          let medalIcon = "looks_one";
          let height = 180;
          let crownColor = "#FFD700";

          if (isSecond) {
            medalColor = "#C0C0C0"; // Silver
            medalIcon = "looks_two";
            height = 150;
          } else if (isThird) {
            medalColor = "#CD7F32"; // Bronze
            medalIcon = "looks_3";
            height = 130;
          }

          return (
            <View key={user._id} className="items-center mx-2" style={{ width: width * 0.28 }}>
              {isFirst && (
                <MaterialIcons name="workspace-premium" size={24} color="#FFD700" style={{ marginBottom: -8, zIndex: 10 }} />
              )}
              <View className="relative">
                <View 
                  className="rounded-full overflow-hidden border-4" 
                  style={{ borderColor: medalColor, width: isFirst ? 80 : 65, height: isFirst ? 80 : 65 }}
                >
                  <Image 
                    source={{ uri: `https://i.pravatar.cc/150?u=${user._id}` }} 
                    className="w-full h-full"
                  />
                </View>
                <View 
                  className="absolute -bottom-2 -right-1 w-7 h-7 rounded-full items-center justify-center border-2 border-white"
                  style={{ backgroundColor: medalColor }}
                >
                   <Text className="text-white text-[10px] font-bold">{user.rank}</Text>
                </View>
              </View>
              
              <Text className="text-[#111c2d] text-xs mt-3 text-center" numberOfLines={1} style={{ fontFamily: 'Manrope_700Bold' }}>
                {user.name.split(' ')[0]}
              </Text>
              <Text className="text-[#0d9488] text-[10px] font-bold" style={{ fontFamily: 'Inter_600SemiBold' }}>
                {user.impact_points.toLocaleString()} pts
              </Text>

              {/* Pedestal visual */}
              <LinearGradient
                colors={isFirst ? ['#0d9488', '#0f766e'] : ['#e2e8f0', '#cbd5e1']}
                className="w-full mt-3 rounded-t-2xl shadow-sm"
                style={{ height: isFirst ? 40 : (isSecond ? 25 : 15) }}
              />
            </View>
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#f0fdfa]">
       {/* Background Decor */}
       <View className="absolute top-0 w-full h-80 opacity-20">
        <LinearGradient
          colors={['#13a89e', '#f0fdfa']}
          className="flex-1"
        />
      </View>

      {/* Header */}
      <View className="flex-row justify-between items-center px-6 py-4 z-10">
        <TouchableOpacity onPress={onBack} className="w-10 h-10 items-center justify-center rounded-full bg-white/80 shadow-sm">
          <MaterialIcons name="arrow-back" size={24} color="#0f766e" />
        </TouchableOpacity>
        <Text className="text-xl text-[#042f2e]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>Ranking</Text>
        <View className="w-10" />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Podium section */}
        {renderTopThree()}

        {/* Full List */}
        <View className="px-6">
          <View className="bg-white rounded-[32px] p-6 shadow-sm border border-teal-50">
            <Text className="text-xs text-slate-400 uppercase tracking-widest mb-6 font-bold" style={{ fontFamily: 'Inter_600SemiBold' }}>
              Top Donantes Comunitarios
            </Text>

            {!topDonors ? (
              <Text className="text-center py-10 text-slate-400">Cargando campeones...</Text>
            ) : topDonors.slice(3).map((user, index) => (
              <View key={user._id} className="flex-row items-center mb-5">
                <Text className="w-6 text-slate-400 font-bold text-xs">{index + 4}</Text>
                <Image 
                  source={{ uri: `https://i.pravatar.cc/150?u=${user._id}` }} 
                  className="w-10 h-10 rounded-full mr-4 bg-slate-100"
                />
                <View className="flex-1">
                  <Text className="text-[#111c2d] text-sm font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>{user.name}</Text>
                  <Text className="text-slate-500 text-[10px]" style={{ fontFamily: 'Inter_400Regular' }}>Impacto Certificado</Text>
                </View>
                <View className="items-end">
                   <Text className="text-[#0d9488] font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>{user.impact_points.toLocaleString()}</Text>
                   <Text className="text-[8px] text-slate-400 uppercase font-black">puntos</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recommendation / Gamification Text */}
        <View className="px-10 py-10 items-center">
            <MaterialIcons name="auto-awesome" size={24} color="#fab005" />
            <Text className="text-center text-slate-500 text-xs mt-3 leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
              Los puntos se obtienen al realizar donaciones verificadas y compartir causas. ¡Sube en el ranking para desbloquear insignias especiales!
            </Text>
        </View>

      </ScrollView>

      {/* Floating "My Rank" card */}
      <View className="absolute bottom-10 left-6 right-6">
        <BlurView intensity={80} className="rounded-[24px] overflow-hidden border border-white/40 shadow-xl">
          <LinearGradient
            colors={['rgba(13, 148, 136, 0.9)', 'rgba(15, 118, 110, 0.9)']}
            className="flex-row items-center p-5"
            start={{x:0, y:0}} end={{x:1, y:1}}
          >
            <View className="w-12 h-12 rounded-full bg-white/20 items-center justify-center mr-4">
              <Text className="text-white font-black text-lg">{myRank}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-white/80 text-[10px] font-bold uppercase tracking-widest">Tu Posición Actual</Text>
              <Text className="text-white text-lg font-bold" style={{ fontFamily: 'Manrope_700Bold' }}>
                {currentUser?.name || "Invitado"}
              </Text>
            </View>
            <View className="items-end">
               <Text className="text-white font-black text-xl">{currentUser?.impact_points || 0}</Text>
               <Text className="text-white/60 text-[8px] uppercase">pts</Text>
            </View>
          </LinearGradient>
        </BlurView>
      </View>
    </SafeAreaView>
  );
}

const BlurView = ({ children, intensity, className, style }: any) => (
  <View className={className} style={[{ backgroundColor: 'rgba(255,255,255,0.8)' }, style]}>
    {children}
  </View>
);
