import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { router } from "expo-router";
import { CheckCircle2, Home, MapPin, Wallet } from "lucide-react";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    Text,
    View
} from "react-native";

export default function AideRetourScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<"info" | "confirm" | "success">("info");

  const handleDemande = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep("success");
    }, 2000);
  };

  if (step === "success") {
    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-black">
        <View className="flex-1 px-6 pt-24 pb-12 items-center justify-center">
          <MotiView
            from={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="items-center"
          >
            <View className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full items-center justify-center mb-6">
              <CheckCircle2 color="#10b981" size={48} />
            </View>
            <Text className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 text-center">
              Demande envoyée!
            </Text>
            <Text className="text-zinc-500 dark:text-zinc-400 text-center mb-8">
              Votre demande d'aide au retour a été enregistrée. Le coordonnateur HCR va examiner votre dossier.
            </Text>
            <Button
              title="Retourner à mon profil"
              onPress={() => router.push("/(tabs)/mon-profil")}
              fullWidth
            />
          </MotiView>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <ScrollView
        className="flex-1 px-6 pt-12 pb-24"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          className="mb-8"
        >
          <Text className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
            Aide au Retour
          </Text>
          <Text className="text-zinc-500 dark:text-zinc-400">
            Programme d'assistance au retour volontaire
          </Text>
        </MotiView>

        {/* Informations sur le programme */}
        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 100 }}
        >
          <Card className="mb-6 p-6 bg-primary/5 border-primary/20">
            <View className="flex-row items-center mb-4">
              <View className="w-12 h-12 bg-primary/10 rounded-xl items-center justify-center mr-4">
                <Wallet color="#3b82f6" size={24} />
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  Somme forfaitaire
                </Text>
                <Text className="text-primary font-bold text-xl">
                  150 000 FCFA
                </Text>
              </View>
            </View>
            <Text className="text-zinc-600 dark:text-zinc-400 text-sm leading-5">
              Cette aide financière vous est accordée pour faciliter votre retour volontaire dans votre village d'origine, une fois que la situation de sécurité le permet.
            </Text>
          </Card>
        </MotiView>

        {/* Conditions */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
        >
          <Card className="mb-6 p-6">
            <View className="flex-row items-center mb-4">
              <View className="w-8 h-8 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg items-center justify-center mr-3">
                <Home color="#10b981" size={16} />
              </View>
              <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Conditions d'éligibilité
              </Text>
            </View>

            <View className="gap-3">
              <View className="flex-row items-start">
                <CheckCircle2 color="#10b981" size={18} className="mr-2 mt-0.5" />
                <Text className="text-zinc-600 dark:text-zinc-400 flex-1">
                  Être enregistré comme réfugié dans le système HCR
                </Text>
              </View>
              <View className="flex-row items-start">
                <CheckCircle2 color="#10b981" size={18} className="mr-2 mt-0.5" />
                <Text className="text-zinc-600 dark:text-zinc-400 flex-1">
                  Résider actuellement au Tchad (Darfour ou Centrafrique)
                </Text>
              </View>
              <View className="flex-row items-start">
                <CheckCircle2 color="#10b981" size={18} className="mr-2 mt-0.5" />
                <Text className="text-zinc-600 dark:text-zinc-400 flex-1">
                  Le calme est revenu dans votre zone d'origine
                </Text>
              </View>
              <View className="flex-row items-start">
                <CheckCircle2 color="#10b981" size={18} className="mr-2 mt-0.5" />
                <Text className="text-zinc-600 dark:text-zinc-400 flex-1">
                  Votre sécurité peut être assurée à votre retour
                </Text>
              </View>
            </View>
          </Card>
        </MotiView>

        {/* Processus */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 300 }}
        >
          <Card className="mb-6 p-6">
            <View className="flex-row items-center mb-4">
              <View className="w-8 h-8 bg-amber-50 dark:bg-amber-950/30 rounded-lg items-center justify-center mr-3">
                <MapPin color="#f59e0b" size={16} />
              </View>
              <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Processus
              </Text>
            </View>

            <View className="gap-3">
              <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                <Text className="font-bold text-primary">1.</Text> Soumission de la demande via cette application
              </Text>
              <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                <Text className="font-bold text-primary">2.</Text> Vérification par le coordonnateur HCR (2-5 jours)
              </Text>
              <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                <Text className="font-bold text-primary">3.</Text> Validation et versement de l'aide sur votre téléphone mobile
              </Text>
              <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                <Text className="font-bold text-primary">4.</Text> Suivi de votre retour et réintégration
              </Text>
            </View>
          </Card>
        </MotiView>

        {/* Avertissement */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 400 }}
        >
          <Card className="mb-6 p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
            <Text className="text-amber-800 dark:text-amber-400 text-sm">
              <Text className="font-bold">Important:</Text> Cette aide est destinée uniquement aux retours volontaires sûrs. Le HCR continuera de surveiller la situation dans votre région d'origine.
            </Text>
          </Card>
        </MotiView>

        {/* Boutons d'action */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 500 }}
          className="gap-3"
        >
          <Button
            title="Soumettre ma demande d'aide au retour"
            onPress={handleDemande}
            loading={isLoading}
            fullWidth
          />
          <Button
            title="Annuler"
            variant="ghost"
            onPress={() => router.back()}
            fullWidth
          />
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}
