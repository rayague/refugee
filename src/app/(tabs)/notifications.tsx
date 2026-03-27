import { Card } from "@/components/ui/card";
import {
    AlertCircle,
    CheckCircle2,
    ChevronRight,
    Heart,
    Info
} from "lucide-react";
import { MotiView } from "moti";
import React from "react";
import {
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const NOTIFICATIONS = [
  {
    id: "1",
    title: "Aide Médicale Requise",
    desc: "Besoins urgents pour le Camp Nord (Secteur A-3). 5 kits de premiers secours nécessaires.",
    time: "Il y a 10 min",
    type: "critical",
    icon: AlertCircle,
    color: "#f43f5e",
  },
  {
    id: "2",
    title: "Distribution Validée",
    desc: "La distribution d'aide pour la zone B a été confirmée par l'administrateur.",
    time: "Il y a 2h",
    type: "success",
    icon: CheckCircle2,
    color: "#10b981",
  },
  {
    id: "3",
    title: "Mise à jour Système",
    desc: "L'application mobile Refugee a été mise à jour en version 1.0.2.",
    time: "Hier, 14:20",
    type: "info",
    icon: Info,
    color: "#3b82f6",
  },
  {
    id: "4",
    title: "Don Privé Reçu",
    desc: "Un don anonyme de kits scolaires est en attente de tri au dépôt central.",
    time: "15 Mars",
    type: "info",
    icon: Heart,
    color: "#ec4899",
  },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <View className="flex-1 px-6 pt-12 pb-24">
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          className="flex-row justify-between items-center mb-8"
        >
          <Text className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 italic">
            Alertes
          </Text>
          <TouchableOpacity className="bg-primary/5 px-4 py-2 rounded-2xl border border-primary/10">
            <Text className="text-primary font-bold text-xs uppercase italic">
              Tout marquer
            </Text>
          </TouchableOpacity>
        </MotiView>

        {/* Notifications List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {NOTIFICATIONS.map((notif, index) => (
            <MotiView
              key={notif.id}
              from={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 100 }}
              className="mb-4"
            >
              <TouchableOpacity activeOpacity={0.8}>
                <Card
                  className={`p-5 flex-row ${index === 0 ? "bg-zinc-50/80 dark:bg-zinc-900/80 border-primary/20 shadow-lg shadow-primary/5" : ""}`}
                >
                  <View
                    className="w-12 h-12 rounded-2xl items-center justify-center mr-4"
                    style={{ backgroundColor: `${notif.color}15` }}
                  >
                    <notif.icon color={notif.color} size={24} />
                  </View>
                  <View className="flex-1">
                    <View className="flex-row justify-between items-center mb-1">
                      <Text className="font-bold text-zinc-900 dark:text-zinc-100">
                        {notif.title}
                      </Text>
                      <Text className="text-zinc-400 text-[10px] font-medium">
                        {notif.time}
                      </Text>
                    </View>
                    <Text className="text-zinc-500 text-xs leading-5">
                      {notif.desc}
                    </Text>

                    {index === 0 && (
                      <View className="mt-3 flex-row items-center">
                        <Text className="text-primary font-bold text-xs">
                          Agir maintenant
                        </Text>
                        <ChevronRight
                          color="#3b82f6"
                          size={14}
                          className="ml-1"
                        />
                      </View>
                    )}
                  </View>
                  {index === 0 && (
                    <View className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full" />
                  )}
                </Card>
              </TouchableOpacity>
            </MotiView>
          ))}

          <TouchableOpacity className="items-center py-8">
            <Text className="text-zinc-400 font-medium">
              Charger les alertes plus anciennes
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
