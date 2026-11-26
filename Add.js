// Add.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data';

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [card, setCard] = useState('');
    const [type, setType] = useState('Grass');

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Pokémon Name:</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Pikachu"
                value={name}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Card Number (151 Set):</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. 25"
                keyboardType="numeric"
                value={card}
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

            <Button
                title="SUBMIT"
                onPress={() => {
                    const item = { key: name, card: card };
                    // Find the section index matching the chosen type
                    // 找出符合所選屬性的分類索引值
                    const sectionIndex = datasource.findIndex(
                        (section) => section.title === type
                    );

                    if (sectionIndex !== -1) {
                        datasource[sectionIndex].data.push(item);
                    }
                    navigation.navigate('Home');
                }}
            />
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
});

export default Add;