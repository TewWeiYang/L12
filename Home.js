// Home.js
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SectionList, Image, Button } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { datasource } from './Data';

const Home = ({ navigation }) => {
    // Forces SectionList to re-render when returning from Add or Edit
    // 確保從 Add 或 Edit 返回時，強制刷新列表顯示最新資料
    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            setRefresh((prev) => !prev);
        });
        return unsubscribe;
    }, [navigation]);

    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        key: item.key,
                        card: item.card,
                    });
                }}
            >
                <Text style={styles.textStyle}>{item.key}</Text>

                {item.card ? (
                    <Image
                        source={{
                            uri:
                                'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_' +
                                item.card +
                                '-2x.png',
                        }}
                        style={{ width: 200, height: 280, resizeMode: 'contain' }}
                    />
                ) : null}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.buttonContainer}>
                <Button
                    title="ADD POKEMON"
                    onPress={() => navigation.navigate('Add')}
                />
            </View>

            <SectionList
                sections={datasource}
                extraData={refresh}
                contentContainerStyle={{ padding: 10 }}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title, bgcolor, icon, iconColor } }) => (
                    <View style={[styles.headerContainer, { backgroundColor: bgcolor }]}>
                        <FontAwesome6 name={icon} size={20} color={iconColor} />
                        <Text style={[styles.headerText, { color: iconColor }]}>{title}</Text>
                    </View>
                )}
            />
            <StatusBar style="auto" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginBottom: 20,
    },
    buttonContainer: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    opacityStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        padding: 15,
        backgroundColor: 'white',
    },
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
        fontWeight: 'bold',
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 8,
        borderWidth: 1,
        gap: 8,
    },
    headerText: {
        fontSize: 20,
        textAlign: 'center',
        fontWeight: 'bold',
    },
});

export default Home;