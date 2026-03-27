import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { router } from "expo-router";
import { MotiView } from "moti";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function LoginScreen() {
  const [nom, setNom] = useState("");
  const [prenoms, setPrenoms] = useState("");
  const [telephone, setTelephone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = () => {
    if (isLogin) {
      if (!nom || !prenoms || !telephone) return;
    } else {
      if (!nom || !prenoms || !telephone) return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.replace("/(tabs)/mon-profil");
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white dark:bg-black"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-16 pb-8 items-center justify-center max-w-md mx-auto w-full">
          <MotiView
            from={{ opacity: 0, scale: 0.9, translateY: -20 }}
            animate={{ opacity: 1, scale: 1, translateY: 0 }}
            transition={{ type: "timing", duration: 800 }}
            className="items-center mb-10"
          >
            <View className="w-24 h-24 bg-primary/10 rounded-3xl items-center justify-center mb-5">
              <View className="w-12 h-12 bg-primary rounded-2xl shadow-lg shadow-primary/30" />
            </View>
            <Text className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3 text-center">
              Refugee Connect
            </Text>
            <Text className="text-zinc-500 dark:text-zinc-400 text-center text-base leading-5">
              {isLogin ? "Connectez-vous pour accéder à votre profil" : "Créez votre compte pour vous enregistrer"}
            </Text>
          </MotiView>

          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: "timing", duration: 600, delay: 200 }}
            className="w-full bg-white dark:bg-zinc-900/50 rounded-3xl p-6 shadow-sm border border-zinc-100 dark:border-zinc-800"
          >
            <Text className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-5 text-center">
              {isLogin ? "Connexion" : "Inscription"}
            </Text>
            {!isLogin && (
              <>
                <Input
                  label="Nom"
                  placeholder="Votre nom de famille"
                  value={nom}
                  onChangeText={setNom}
                />
                <Input
                  label="Prénoms"
                  placeholder="Vos prénoms"
                  value={prenoms}
                  onChangeText={setPrenoms}
                  className="mt-3"
                />
              </>
            )}
            {isLogin && (
              <Input
                label="Nom et Prénoms"
                placeholder="ex: DUPONT Jean Pierre"
                value={nom}
                onChangeText={setNom}
              />
            )}
            <Input
              label="Numéro de téléphone"
              placeholder="+235 XX XX XX XX"
              keyboardType="phone-pad"
              value={telephone}
              onChangeText={setTelephone}
              className="mt-3"
            />
            <Text className="text-zinc-400 text-xs mt-2 ml-1">
              Ce numéro servira de mot de passe pour vos connexions futures
            </Text>

            <Button
              title={isLogin ? "Se connecter" : "Créer mon compte"}
              onPress={handleSubmit}
              loading={isLoading}
              disabled={!nom || (isLogin ? false : !prenoms) || !telephone}
              className="mt-8"
              fullWidth
            />

            <TouchableOpacity
              onPress={() => setIsLogin(!isLogin)}
              className="mt-5 items-center py-2"
            >
              <Text className="text-primary font-semibold text-sm">
                {isLogin ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
              </Text>
            </TouchableOpacity>
          </MotiView>

          <Text className="text-zinc-400 text-center mt-6 text-xs">
            En continuant, vous acceptez nos conditions d'utilisation
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
