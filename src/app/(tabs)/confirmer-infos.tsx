import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { router } from "expo-router";
import { CheckCircle2, MapPin, Phone } from "lucide-react";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    Text,
    View
} from "react-native";

export default function ConfirmerInfosScreen() {
  const [telephone, setTelephone] = useState("+235 66 12 34 56");
  const [localisation, setLocalisation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [gpsCoords, setGpsCoords] = useState<{lat: number, lng: number} | null>(null);

  const getGPSLocation = () => {
    // Simulation de récupération GPS
    setIsLoading(true);
    setTimeout(() => {
      setGpsCoords({ lat: 12.1348, lng: 15.0557 }); // Coordonnées N'Djamena
      setLocalisation("Camp de réfugiés N'Djamena - Zone A (GPS)");
      setIsLoading(false);
    }, 2000);
  };

  const handleConfirm = () => {
    if (!telephone || !localisation) {
      Alert.alert("Erreur", "Veuillez confirmer votre téléphone et votre localisation.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        "Confirmation réussie",
        "Vos informations ont été mises à jour avec succès.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    }, 1500);
  };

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
            Confirmer mes informations
          </Text>
          <Text className="text-zinc-500 dark:text-zinc-400">
            Veuillez vérifier et mettre à jour vos coordonnées
          </Text>
        </MotiView>

        {/* Message important */}
        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 100 }}
        >
          <Card className="mb-6 p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
            <Text className="text-amber-800 dark:text-amber-400 text-sm">
              Cette confirmation est requise toutes les 2 semaines pour maintenir votre enregistrement actif.
            </Text>
          </Card>
        </MotiView>

        {/* Formulaire téléphone */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
        >
          <Card className="mb-6 p-6">
            <View className="flex-row items-center mb-4">
              <View className="w-8 h-8 bg-primary/10 rounded-lg items-center justify-center mr-3">
                <Phone color="#3b82f6" size={16} />
              </View>
              <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Numéro de téléphone
              </Text>
            </View>
            <Input
              label="Votre numéro actuel"
              placeholder="+235 XX XX XX XX"
              keyboardType="phone-pad"
              value={telephone}
              onChangeText={setTelephone}
            />
            <Text className="text-zinc-400 text-xs mt-2">
              Ce numéro permettra de vous contacter pour les mises à jour.
            </Text>
          </Card>
        </MotiView>

        {/* GPS Localisation */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 300 }}
        >
          <Card className="mb-6 p-6">
            <View className="flex-row items-center mb-4">
              <View className="w-8 h-8 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg items-center justify-center mr-3">
                <MapPin color="#10b981" size={16} />
              </View>
              <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Localisation GPS
              </Text>
            </View>

            {gpsCoords ? (
              <View className="mb-4">
                <View className="flex-row items-center mb-2">
                  <CheckCircle2 color="#10b981" size={20} className="mr-2" />
                  <Text className="text-emerald-600 dark:text-emerald-400 font-bold">
                    Position GPS capturée
                  </Text>
                </View>
                <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                  Latitude: {gpsCoords.lat.toFixed(4)}°
                </Text>
                <Text className="text-zinc-600 dark:text-zinc-400 text-sm">
                  Longitude: {gpsCoords.lng.toFixed(4)}°
                </Text>
              </View>
            ) : (
              <Text className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                Appuyez sur le bouton ci-dessous pour capturer votre position GPS actuelle.
              </Text>
            )}

            <Button
              title={gpsCoords ? "Actualiser la position" : "Capturer ma position GPS"}
              variant={gpsCoords ? "secondary" : "primary"}
              onPress={getGPSLocation}
              loading={isLoading}
              fullWidth
            />
          </Card>
        </MotiView>

        {/* Résumé */}
        {gpsCoords && telephone && (
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: 400 }}
          >
            <Card className="mb-6 p-6 bg-primary/5 border-primary/20">
              <Text className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Résumé de la confirmation
              </Text>
              <View className="gap-2">
                <Text className="text-zinc-600 dark:text-zinc-400">
                  <Text className="font-bold">Téléphone:</Text> {telephone}
                </Text>
                <Text className="text-zinc-600 dark:text-zinc-400">
                  <Text className="font-bold">Position:</Text> {localisation || "En attente..."}
                </Text>
              </View>
            </Card>
          </MotiView>
        )}

        {/* Bouton de confirmation */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 500 }}
        >
          <Button
            title="Confirmer mes informations"
            onPress={handleConfirm}
            loading={isLoading}
            disabled={!telephone || !gpsCoords}
            fullWidth
          />
          <Button
            title="Annuler"
            variant="ghost"
            onPress={() => router.back()}
            className="mt-3"
            fullWidth
          />
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}
