// Edit.js
import React, { useState } from 'react';
import { View, Text, Button, TextInput, Alert, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.key);
    const [card, setCard] = useState(String(route.params.card));
    const [type, setType] = useState(route.params.type);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Pokémon Name:</Text>
            <TextInput
                value={name}
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Card Number:</Text>
            <TextInput
                value={card}
                keyboardType="numeric"
                style={styles.input}
                onChangeText={(text) => setCard(text)}
            />

            <Text style={styles.label}>Type:</Text>
            <Picker
                selectedValue={type}
                onValueChange={(value) => setType(value)}
            >
                <Picker.Item label="Grass" value="Grass" />
                <Picker.Item label="Electric" value="Electric" />
                <Picker.Item label="Psychic" value="Psychic" />
                <Picker.Item label="Trainer" value="Trainer" />
            </Picker>

            <View style={styles.buttonRow}>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Save"
                        onPress={() => {
                            const oldIndex = datasource.findIndex(
                                (section) => section.title === route.params.type
                            );
                            const newIndex = datasource.findIndex(
                                (section) => section.title === type
                            );

                            if (oldIndex === newIndex) {
                                // Same type: update item in place / 屬性不變：原地更新
                                datasource[oldIndex].data[route.params.index] = {
                                    key: name,
                                    card: card,
                                };
                            } else {
                                // Type changed: remove from old section and add to new section
                                // 屬性改變：從舊分類移除，再加入新分類
                                datasource[oldIndex].data.splice(route.params.index, 1);
                                datasource[newIndex].data.push({
                                    key: name,
                                    card: card,
                                });
                            }

                            navigation.navigate('Home');
                        }}
                    />
                </View>

                <View style={styles.buttonWrapper}>
                    <Button
                        title="Delete"
                        color="red"
                        onPress={() => {
                            const sectionIndex = datasource.findIndex(
                                (section) => section.title === route.params.type
                            );
                            Alert.alert('Confirm Delete', 'Are you sure you want to delete this Pokémon?', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        datasource[sectionIndex].data.splice(route.params.index, 1);
                                        navigation.navigate('Home');
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 15,
        gap: 10,
    },
    label: {
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        padding: 8,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 10,
    },
    buttonWrapper: {
        flex: 1,
    },
});

export default Edit;