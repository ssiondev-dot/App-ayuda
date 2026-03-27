import React, { useState, useEffect } from 'react';
import { ConvexProvider, ConvexReactClient, useQuery, useMutation } from 'convex/react';
import { Platform } from 'react-native';
import { api } from './convex/_generated/api';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, BackHandler } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useFonts, Manrope_800ExtraBold, Manrope_700Bold, Manrope_600SemiBold } from '@expo-google-fonts/manrope';
import { Inter_400Regular, Inter_500Medium } from '@expo-google-fonts/inter';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CaseDetailsScreen from './CaseDetailsScreen';
import ProfileScreen from './ProfileScreen';
import ImpactScreen from './ImpactScreen';
import RegisterScreen from './RegisterScreen';
import CreateCaseScreen from './CreateCaseScreen';
import OnboardingScreen from './OnboardingScreen';
import PaymentMethodsScreen from './PaymentMethodsScreen';
import PaymentProcessScreen from './PaymentProcessScreen';
import PaymentConfirmationScreen from './PaymentConfirmationScreen';
import LeaderboardScreen from './LeaderboardScreen';
import CreateUpdateScreen from './CreateUpdateScreen';


const { width } = Dimensions.get('window');
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL || 'https://clean-tapir-794.convex.cloud';
const convex = new ConvexReactClient(convexUrl, {
  unsavedChangesWarning: false,
});



// Tipos para las props de ImpactCard
interface ImpactCardProps {
  imageUri: string;
  badges: Array<{ text: string; color: string; textColor: string }>;
  title: string;
  description: string;
  amount: string;
  progress: number; // 0 to 100
  progressText: string;
  onNavigate: (data: any) => void;
}

// Componente: Tarjeta de Campaña (ImpactCard)
const ImpactCard = ({
  imageUri,
  badges,
  title,
  description,
  amount,
  progress,
  progressText,
  onNavigate,
  campaign
}: ImpactCardProps & { campaign: any }) => {
  return (
    <View className="bg-[#ffffff] rounded-3xl mb-6 overflow-hidden shadow-sm">
      {/* Imagen Header */}
      <View className="relative h-48 w-full bg-slate-200">
        <Image source={{ uri: imageUri }} className="w-full h-full" resizeMode="cover" />
        
        {/* Badges Flotantes */}
        <View className="absolute top-4 left-4 flex-row space-x-2">
          {badges.map((badge, index) => (
            <View 
              key={index} 
              className="px-3 py-1 rounded-full" 
              style={{ backgroundColor: badge.color }}
            >
              <Text className="text-[10px] font-bold tracking-wider" style={{ color: badge.textColor, fontFamily: 'Inter_500Medium' }}>
                {badge.text}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Contenido de la Tarjeta */}
      <View className="p-5">
        <Text className="text-xl text-[#111c2d] mb-2" style={{ fontFamily: 'Manrope_700Bold' }}>
          {title}
        </Text>
        <Text className="text-sm text-slate-600 mb-5 leading-5" style={{ fontFamily: 'Inter_400Regular' }}>
          {description}
        </Text>

        {/* Progreso */}
        <View className="flex-row justify-between items-end mb-2">
          <Text className="text-sm" style={{ fontFamily: 'Inter_500Medium', color: '#00685f' }}>
            <Text style={{ fontFamily: 'Manrope_700Bold' }}>{amount}</Text> comprometidos
          </Text>
          <Text className="text-xs text-slate-500" style={{ fontFamily: 'Inter_500Medium' }}>
            {progressText}
          </Text>
        </View>

        {/* Barra de Progreso */}
        <View className="h-1.5 w-full bg-slate-100 rounded-full mb-5 overflow-hidden">
          <LinearGradient
            colors={['#13a89e', '#0f8a82']}
            style={{ width: `${progress}%`, height: '100%', borderRadius: 9999 }}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        </View>

        {/* CTA */}
        <TouchableOpacity 
          className="w-full overflow-hidden rounded-xl active:opacity-90"
          onPress={() => onNavigate({ 
            imageUri, 
            badges, 
            title, 
            description, 
            amount, 
            progress, 
            progressText,
            raised_amount: campaign.raised_amount,
            goal_amount: campaign.goal_amount
          })}
        >
          <View className="bg-[#13a89e] py-3.5 items-center justify-center">
            <Text className="text-white text-sm" style={{ fontFamily: 'Manrope_700Bold' }}>
              Ver detalles
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export function HomeScreen({ onNavigate, onNavigateTab, userData }: { onNavigate: (data: any) => void; onNavigateTab: (tab: string) => void; userData?: any }) {
  const campaigns = useQuery(api.campaigns.getActive);
  const stats = useQuery(api.campaigns.getStats);

  return (
      <SafeAreaView className="flex-1 bg-[#f0f8f8]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 160 }} showsVerticalScrollIndicator={false}>
        
        {/* 1. Barra Superior (Header) */}
        <View className="flex-row justify-between items-center px-6 py-4">
          <TouchableOpacity>
            {/* Como MaterialSymbols no está disponible por defecto en @expo/vector-icons, usamos un equivalente o configuramos MaterialIcons. Aquí asumo la sintaxis solicitada. */}
            <View className="w-8 h-8 items-center justify-center">
               <View className="w-5 h-0.5 bg-[#00685f] mb-1 rounded-full" />
               <View className="w-5 h-0.5 bg-[#00685f] mb-1 rounded-full" />
               <View className="w-5 h-0.5 bg-[#00685f] rounded-full" />
            </View>
          </TouchableOpacity>
          <Text className="text-xl text-[#111c2d]" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            {userData ? `Hola, ${userData.name.split(' ')[0]}` : 'The Living Ledger'}
          </Text>
          <Image 
            source={{ uri: userData?.role === 'solicitor' ? 'https://i.pravatar.cc/150?img=12' : 'https://i.pravatar.cc/150?img=11' }} 
            className="w-10 h-10 rounded-full bg-slate-200"
          />
        </View>
        
        {/* 2. Sección Héroe */}
        <View className="px-6 py-8 items-center relative overflow-hidden">
          {/* Un fondo sutil similar a un Gradient Mesh (simulado con LinearGradient en fondo) */}
          <View className="absolute top-0 w-[200%] h-[200%] opacity-20 -z-10">
            <LinearGradient
              colors={['#e0f2f1', '#f9f9ff', '#e8f5e9']}
              className="flex-1"
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          </View>

          {/* Badge Hito */}
          <View className="flex-row items-center bg-[#e6fcf5] px-4 py-1.5 rounded-full mb-6 mt-4">
            <View className="w-2 h-2 rounded-full bg-[#13a89e] mr-2 shadow-sm" style={{ shadowColor: '#13a89e', shadowOffset: {width: 0, height: 0}, shadowOpacity: 0.8, shadowRadius: 4}} />
            <Text className="text-[10px] text-[#13a89e] font-bold tracking-widest" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
              HITO EN VIVO
            </Text>
          </View>

          {/* Montos */}
          <Text className="text-5xl text-[#0b3d39] mb-2 tracking-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            {stats ? `$${stats.totalRaised.toLocaleString()}` : '...'}
          </Text>
          <Text className="text-lg text-[#64748b] mb-10" style={{ fontFamily: 'Manrope_600SemiBold' }}>
            Recaudado Juntos
          </Text>

          {/* Cita Glassmorphism */}
          <View 
            className="w-full bg-white rounded-[24px] p-8 mb-4 border border-slate-50"
            style={{
              shadowColor: '#cbd5e1',
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.2,
              shadowRadius: 20,
              elevation: 5,
            }}
          >
            <Text className="text-center text-[#334155] text-[15px] italic leading-relaxed" style={{ fontFamily: 'Inter_400Regular' }}>
              "Cada contribución impulsa una reacción en cadena de cambio. Estos fondos se distribuyen instantáneamente a nuestras prioridades comunitarias más críticas."
            </Text>
          </View>
        </View>

        {/* 3. Sección de Contenido */}
        <View className="px-6 pt-4 mb-6">
          <Text className="text-[28px] text-[#1e293b] mb-2 leading-tight" style={{ fontFamily: 'Manrope_800ExtraBold' }}>
            A dónde va tu{'\n'}Impacto
          </Text>
          <Text className="text-[15px] text-[#64748b] mb-4" style={{ fontFamily: 'Inter_400Regular' }}>
            Apoyo directo para nuestras principales prioridades.
          </Text>
          <TouchableOpacity>
            <Text className="text-[14px] text-[#13a89e] font-bold tracking-wide" style={{ fontFamily: 'Manrope_700Bold' }}>
              Explorar necesidades  →
            </Text>
          </TouchableOpacity>
        </View>

        {/* 4. Tarjetas de Campaña */}
        <View className="px-6">
          {!campaigns ? (
            <View className="py-20 items-center justify-center">
              <Text className="text-slate-400" style={{ fontFamily: 'Inter_400Regular' }}>Cargando historias...</Text>
            </View>
          ) : campaigns.length === 0 ? (
            <View className="py-20 items-center justify-center bg-white rounded-3xl border border-dashed border-slate-200">
              <MaterialIcons name="campaign" size={48} color="#cbd5e1" />
              <Text className="text-slate-400 mt-4 text-center px-10" style={{ fontFamily: 'Inter_400Regular' }}>
                No hay campañas activas en este momento. ¡Sé el primero en crear una!
              </Text>
            </View>
          ) : (
            campaigns.map((camp) => {
              const progress = Math.min(Math.round((camp.raised_amount / camp.goal_amount) * 100), 100);
              return (
                <ImpactCard
                  key={camp._id}
                  onNavigate={onNavigate}
                  campaign={camp}
                  imageUri={camp.evidence_urls[0] || "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&q=80"}
                  badges={[
                    { text: 'ACTIVO', color: '#13a89e', textColor: '#ffffff' },
                    { text: camp.category.toUpperCase(), color: '#ffffff', textColor: '#111c2d' },
                  ]}
                  title={camp.title}
                  description={camp.story.substring(0, 100) + (camp.story.length > 100 ? '...' : '')}
                  amount={`$${camp.raised_amount.toLocaleString()}`}
                  progress={progress}
                  progressText={`${progress}% Financiado`}
                />
              );
            })
          )}
        </View>

      </ScrollView>

      {/* Barra de Navegación Inferior */}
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
          <MaterialIcons name="menu-book" size={24} color="#0d9488" />
          <Text className="text-[10px] text-[#0d9488] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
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
          className="items-center justify-center px-4 py-2"
          onPress={() => onNavigateTab('profile')}
        >
          <MaterialIcons name="person" size={24} color="#94a3b8" />
          <Text className="text-[10px] text-[#94a3b8] mt-1 font-bold tracking-widest uppercase" style={{ fontFamily: 'Manrope_700Bold' }}>
            PERFIL
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export function MainAppContent() {
  const [activeTab, setActiveTab] = useState<'home' | 'impact' | 'profile'>('home');
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [donationState, setDonationState] = useState<'none' | 'register' | 'payment_method' | 'payment_process' | 'confirmation'>('none');
  const [paymentMethod, setPaymentMethod] = useState<'pagomovil' | 'binance' | null>(null);
  const [isCreatingCase, setIsCreatingCase] = useState(false);
  const [isLeaderboard, setIsLeaderboard] = useState(false);
  const [isCreatingUpdate, setIsCreatingUpdate] = useState(false);
  const [targetCampaign, setTargetCampaign] = useState<any>(null);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [donationAmount, setDonationAmount] = useState<number>(10); // Default $10

  const userData = useQuery(api.users.get, userId ? { id: userId as any } : "skip");




  useEffect(() => {
    const loadUser = async () => {
      const storedId = await AsyncStorage.getItem('userId');
      if (storedId) setUserId(storedId);
    };
    loadUser();
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (isLeaderboard) {
        setIsLeaderboard(false);
        return true;
      }
      if (isCreatingUpdate) {
        setIsCreatingUpdate(false);
        setTargetCampaign(null);
        return true;
      }
      if (isCreatingCase) {

        setIsCreatingCase(false);
        return true;
      }
      if (!hasSeenOnboarding) {
        return true; // Disable back button during onboarding
      }
      if (donationState === 'confirmation') {
        return true; // Disable back during confirmation
      }
      if (donationState === 'payment_process') {
        setDonationState('payment_method');
        return true;
      }
      if (donationState === 'payment_method') {
        setDonationState('register');
        return true;
      }
      if (donationState === 'register') {
        setDonationState('none');
        return true;
      }
      if (selectedCase) {
        setSelectedCase(null);
        return true;
      }
      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [activeTab, selectedCase, isCreatingCase, hasSeenOnboarding, donationState]);

  const [fontsLoaded] = useFonts({
    Manrope_800ExtraBold,
    Manrope_700Bold,
    Manrope_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      {!hasSeenOnboarding ? (
        <OnboardingScreen onFinish={() => setHasSeenOnboarding(true)} />
      ) : donationState === 'confirmation' ? (
        <PaymentConfirmationScreen 
          method={paymentMethod} 
          onFinish={() => {
            setDonationState('none');
            setSelectedCase(null);
            setActiveTab('profile');
          }} 
        />
      ) : donationState === 'payment_process' ? (
        <PaymentProcessScreen
          method={paymentMethod}
          onBack={() => setDonationState('payment_method')}
          onSubmit={async (amount) => {
            setDonationAmount(amount);
            if (selectedCase && userId) {
              await convex.mutation(api.campaigns.donate, {
                campaignId: selectedCase._id,
                donorId: userId as any,
                amount: amount,
                isAnonymous: false,
              });
            }
            setDonationState('confirmation');
          }}
        />
      ) : donationState === 'payment_method' ? (
        <PaymentMethodsScreen 
          caseData={selectedCase}
          onBack={() => setDonationState('register')}
          onSelectMethod={(method) => {
            setPaymentMethod(method);
            setDonationState('payment_process');
          }}
        />
      ) : donationState === 'register' ? (
        <RegisterScreen 
          onBack={() => setDonationState('none')}
          onRegister={(id) => {
            setUserId(id);
            setDonationState('payment_method');
          }}
        />
      ) : selectedCase ? (
        <CaseDetailsScreen 
          caseData={selectedCase} 
          onBack={() => setSelectedCase(null)} 
          onDonatePress={() => setDonationState('register')}
        />
      ) : isCreatingCase ? (
        <CreateCaseScreen 
          onBack={() => setIsCreatingCase(false)}
          onFinish={() => {
            setIsCreatingCase(false);
            setActiveTab('profile');
          }}
        />
      ) : isLeaderboard ? (
        <LeaderboardScreen 
          onBack={() => setIsLeaderboard(false)} 
          userId={userId}
        />
      ) : activeTab === 'profile' ? (
        <ProfileScreen 
          onNavigateTab={(tab) => setActiveTab(tab as any)} 
          onCreateCase={() => setIsCreatingCase(true)}
          onNavigateLeaderboard={() => setIsLeaderboard(true)}
          onPublishUpdate={(camp) => {
            setTargetCampaign(camp);
            setIsCreatingUpdate(true);
          }}
        />
      ) : isCreatingUpdate ? (
        <CreateUpdateScreen 
          campaignId={targetCampaign?._id}
          campaignTitle={targetCampaign?.title}
          onBack={() => {
            setIsCreatingUpdate(false);
            setTargetCampaign(null);
          }}
          onFinish={() => {
            setIsCreatingUpdate(false);
            setTargetCampaign(null);
            setActiveTab('profile');
          }}
        />
      ) : activeTab === 'impact' ? (
        <ImpactScreen
          onDonateGeneral={() => {
            setSelectedCase(null);
            setDonationState('register');
          }}
          onNavigateCase={(data) => setSelectedCase(data)}
          onNavigateTab={(tab) => {
            if (tab === 'home') setActiveTab('home');
            // Add other tab logic if needed
          }}
          onNavigateLeaderboard={() => setIsLeaderboard(true)}
        />
      ) : (
        <HomeScreen 
          onNavigate={(data) => setSelectedCase(data)} 
          onNavigateTab={(tab) => setActiveTab(tab as any)} 
          userData={userData}
        />
      )}
    </SafeAreaProvider>
  );
}



export default function App() {
  return (
    <ConvexProvider client={convex}>
      <MainAppContent />
    </ConvexProvider>
  );
}
