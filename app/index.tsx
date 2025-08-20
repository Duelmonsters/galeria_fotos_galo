import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  const [images, setImages] = useState<string[]>([]);

  // Adicionar foto
  const addFoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const newUri = result.assets[0].uri;
      const updatedList = [...images, newUri];
      setImages(updatedList);
      storeImages(updatedList);
    }
  };

  // Salvar lista
  const storeImages = async (list: string[]) => {
    try {
      await AsyncStorage.setItem("profile_list", JSON.stringify(list));
    } catch (error) {
      console.error("Erro ao salvar imagem", error);
    }
  };

  // Carregar lista
  const getImages = async () => {
    try {
      const value = await AsyncStorage.getItem("profile_list");
      if (value) setImages(JSON.parse(value));
    } catch (error) {
      console.error("Erro ao carregar imagens", error);
    }
  };

  // Excluir foto
  const removeImage = async (uri: string) => {
    try {
      const updatedList = images.filter((img) => img !== uri);
      setImages(updatedList);
      await AsyncStorage.setItem("profile_list", JSON.stringify(updatedList));
    } catch (e) {
      console.error("Não foi possível excluir a imagem", e);
    }
  };

  useEffect(() => {
    getImages();
  }, []);

  return (
    <LinearGradient
      colors={["#000000", "#2c2c2c", "#c9a13d"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Escudo do Galo */}
      <Image source={require("../assets/images/galo.png")} style={styles.logo} />

      <Text style={styles.title}>Clube Atlético Mineiro</Text>
      <Text style={styles.subtitle}>🐓 Galeria do Galo!</Text>

      {/* Botão principal */}
      <TouchableOpacity style={styles.addButton} onPress={addFoto}>
        <Text style={styles.addButtonText}>＋ Adicionar Foto</Text>
      </TouchableOpacity>

      {/* Grid de imagens */}
      <FlatList
        data={images}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item }} style={styles.image} />
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeImage(item)}
            >
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  logo: {
    width: 100,
    height: 120,
    alignSelf: "center",
    marginBottom: 10,
    resizeMode: "contain",
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 5,
    color: "#fff",
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 20,
    color: "#c9a13d",
    fontStyle: "italic",
  },
  addButton: {
    backgroundColor: "#c9a13d",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 6,
    alignSelf: "center",
  },
  addButtonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  card: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 16,
    marginBottom: 18,
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: "rgba(201,161,61,0.4)", // dourado translúcido
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 12,
  },
  deleteButton: {
    backgroundColor: "#ff3333",
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: 8,
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
  },
});
