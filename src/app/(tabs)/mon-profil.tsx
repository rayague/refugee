import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { router } from "expo-router";
import { Calendar, MapPin, Phone, User } from "lucide-react";
import { MotiView } from "moti";
import React from "react";
import {
    SafeAreaView,
    ScrollView,
    Text,
    View
} from "react-native";

// Données mockées du réfugié connecté
const MON_PROFIL = {
  nom: "DUPONT",
  prenoms: "Jean Pierre",
  telephone: "+235 66 12 34 56",
  origine: "Soudan (Darfour)",
  localisation: "Camp de réfugiés N'Djamena - Zone A",
  dateEnregistrement: "15 Mars 2024",
  statut: "Enregistré",
  codeRefugie: "REF-TD-2024-001",
  aideRetour: null, // ou { dateDemande: "20 Mars 2024", statut: "En cours" }
};

export default function MonProfilScreen() {
  return (
    <SafeAreaView className="flex-1 bg-zinc-50 dark:bg-black">
      <ScrollView
        className="flex-1 px-5 pt-10 pb-28"
        showsVerticalScrollIndicator={false}
      >
        <View className="max-w-md mx-auto w-full">
          {/* Header */}
          <MotiView
            from={{ opacity: 0, translateY: -10 }}
            animate={{ opacity: 1, translateY: 0 }}
            className="mb-6"
          >
            <Text className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
              Mon Profil
            </Text>
            <Text className="text-zinc-500 dark:text-zinc-400 text-sm">
              Vos informations d'enregistrement HCR
            </Text>
          </MotiView>

        {/* Carte d'identité réfugié */}
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 100 }}
        >
          <Card className="mb-6 p-6 bg-primary/5 border-primary/20">
            <View className="items-center mb-4">
              <View className="w-24 h-24 bg-primary/10 rounded-full items-center justify-center mb-3">
                <User color="#3b82f6" size={48} />
              </View>
              <Text className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                {MON_PROFIL.prenoms} {MON_PROFIL.nom}
              </Text>
              <Text className="text-zinc-400 font-mono text-xs mt-1">
                {MON_PROFIL.codeRefugie}
              </Text>
            </View>
            <Badge
              label={MON_PROFIL.statut}
              variant="success"
              className="self-center"
            />
          </Card>
        </MotiView>

        {/* Informations détaillées */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
        >
          <Card className="mb-6 p-6">
            <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              Informations Personnelles
            </Text>

            <View className="gap-4">
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl items-center justify-center mr-4">
                  <Phone color="#71717a" size={18} />
                </View>
                <View>
                  <Text className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                    Téléphone
                  </Text>
                  <Text className="text-zinc-900 dark:text-zinc-100 font-bold">
                    {MON_PROFIL.telephone}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl items-center justify-center mr-4">
                  <MapPin color="#71717a" size={18} />
                </View>
                <View>
                  <Text className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                    Localisation Actuelle
                  </Text>
                  <Text className="text-zinc-900 dark:text-zinc-100 font-bold">
                    {MON_PROFIL.localisation}
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-xl items-center justify-center mr-4">
                  <Calendar color="#71717a" size={18} />
                </View>
                <View>
                  <Text className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                    Date d'Enregistrement
                  </Text>
                  <Text className="text-zinc-900 dark:text-zinc-100 font-bold">
                    {MON_PROFIL.dateEnregistrement}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </MotiView>

        {/* Origine */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 300 }}
        >
          <Card className="mb-6 p-6">
            <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              Origine
            </Text>
            <Text className="text-zinc-600 dark:text-zinc-400">
              {MON_PROFIL.origine}
            </Text>
          </Card>
        </MotiView>

        {/* Statut Aide au Retour */}
        {MON_PROFIL.aideRetour && (
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 400 }}
          >
            <Card className="mb-6 p-6 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800">
              <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Demande d'Aide au Retour
              </Text>
              <Badge
                label={MON_PROFIL.aideRetour!.statut}
                variant="info"
                className="self-start mb-2"
              />
              <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                Demande soumise le {MON_PROFIL.aideRetour!.dateDemande}
              </Text>
            </Card>
          </MotiView>
        )}

        {/* Actions */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 500 }}
          className="gap-3"
        >
          <Button
            title="Confirmer mes informations"
            variant="secondary"
            onPress={() => router.push("/(tabs)/confirmer-infos")}
            fullWidth
          />
          {!MON_PROFIL.aideRetour && (
            <Button
              title="Demander l'aide au retour"
              onPress={() => router.push("/(tabs)/aide-retour")}
              fullWidth
            />
          )}
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}
