import * as Location from 'expo-location';
import { Text, ScrollView, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import styles from "../styles/AddPetScreen.styles";
import { useEffect, useState } from "react";
import { petsApi, categoryApi } from "../api";
import ScreenHeader from "../components/ScreenHeader";
import PhotoPicker from '../components/add-pet/PhotoPicker';
import { useUserContext } from '../contexts/user/UserContext';
import PetBasicInfo from '../components/add-pet/PetBasicInfo';
import PetAdditionalInfo from '../components/add-pet/PetAdditionalInfo';
import PetFormActions from '../components/add-pet/PetFormActions';


export default function AddPetScreen({
    navigation,
    route,
}) {
    const petId = route.params?.petId;
    const isEditing = Boolean(petId);
    const { user } = useUserContext();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({
        name: "",
        species: "",
        age: "",
        location: "",
        description: "",
        imageUrl: null,
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                const categoryData = await categoryApi.getAll();
                setCategories(categoryData);

                if (isEditing) {
                    const pet = await petsApi.getById(petId);

                    if (!pet) {
                        Alert.alert("Error", "Pet not found.");
                        navigation.goBack();
                        return;
                    }

                    setForm({
                        name: pet.name || "",
                        species: pet.category_id || "",
                        age: String(pet.age ?? ""),
                        location: pet.location || "",
                        description: pet.description || "",
                        imageUrl: pet.image_url || "",
                    });
                }
            } catch (error) {
                console.log(
                    "Error loading pet data:",
                    error.response?.data || error.message
                );

                Alert.alert("Error", "Could not load pet information.");
            }
        };

        loadData();
    }, [petId, isEditing]);

    const updateField = (field, value) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };


    const handleSubmit = async () => {
        if (!form.name.trim() || !form.species) {
            Alert.alert(
                "Missing information",
                "Please enter a pet name and select a species."
            );
            return;
        }

        const selectedCategory = categories.find(
            (category) => category.id === form.species
        );

        if (!selectedCategory) {
            Alert.alert("Error", "Please select a valid species.");
            return;
        }

        try {
            setIsSubmitting(true);

            let imageUrl = form.imageUrl;

            if (
                imageUrl &&
                (imageUrl.startsWith("file://") ||
                    imageUrl.startsWith("content://"))
            ) {
                imageUrl = await petsApi.saveImage(imageUrl);
            }

            const petData = {
                name: form.name.trim(),
                category_id: selectedCategory.id,
                age: form.age.trim() || null,
                location: form.location.trim(),
                description: form.description.trim(),
                image_url: imageUrl || null,
                ...(isEditing
                    ? {}
                    : {
                        status: "Available",
                        user_id: user?.id,
                    }),
            };

            if (isEditing) {
                await petsApi.updatePet(petId, petData);
                Alert.alert("Success", "Pet updated successfully!");
            } else {
                await petsApi.addPet(petData);
                Alert.alert("Success", "Pet published successfully!");
            }

            navigation.goBack();

        } catch (error) {
            console.log(
                "Error saving pet:",
                error.response?.data || error.message
            );

            Alert.alert(
                "Error",
                "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const useCurrentLocationHandler = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            setErrorMsg('Permission to access location was denied');
            return;
        }

        const location = await Location.getCurrentPositionAsync({});

        const reverseGeocode = await Location.reverseGeocodeAsync({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
        });

        updateField("location", `${reverseGeocode[0].city}, ${reverseGeocode[0].country}`)
    }

    return (
        <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={0}
            >
                <ScrollView
                    contentContainerStyle={styles.content}
                    showsVerticalScrollIndicator={false}
                >
                    <ScreenHeader
                        title={isEditing ? "Edit Pet" : "Add a Pet"}
                        onBack={() => navigation.goBack()}
                    />

                    <Text style={styles.subtitle}>
                        {isEditing
                            ? "Update your pet's information."
                            : "Help a furry friend find their forever home."}
                    </Text>

                    <PhotoPicker
                        imageUri={form.imageUrl}
                        onImageSelected={(uri) => updateField("imageUrl", uri)}
                    />

                    <PetBasicInfo
                        form={form}
                        categories={categories}
                        updateField={updateField}
                    />

                    <PetAdditionalInfo
                        form={form}
                        updateField={updateField}
                        onUseLocation={useCurrentLocationHandler}
                    />

                    <PetFormActions
                        isSubmitting={isSubmitting}
                        isEditing={isEditing}
                        onSubmit={handleSubmit}
                    />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
