import React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#E23744" />
          <TextInput 
            placeholder="Restaurant name or a dish..." 
            style={styles.searchInput}
            placeholderTextColor="#888"
            autoFocus={true}
          />
        </View>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.suggestionTitle}>Popular Searches</Text>
        <View style={styles.tagsContainer}>
          {['Pizza', 'Burger', 'Sushi', 'Pasta', 'Biryani'].map((tag) => (
            <View key={tag} style={styles.tag}>
              <Ionicons name="trending-up-outline" size={14} color="#E23744" />
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  content: {
    padding: 16,
  },
  suggestionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1c1c1c',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee',
    gap: 6,
  },
  tagText: {
    fontSize: 14,
    color: '#444',
  }
});
