import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import RestaurantCard from '../components/RestaurantCard';

// Dummy data
const CATEGORIES = [
  { id: '1', name: 'Offers', icon: 'pricetag-outline' },
  { id: '2', name: 'Healthy', icon: 'leaf-outline' },
  { id: '3', name: 'Pizza', icon: 'pizza-outline' },
  { id: '4', name: 'Burger', icon: 'fast-food-outline' },
  { id: '5', name: 'Coffee', icon: 'cafe-outline' },
];

const RESTAURANTS = [
  {
    id: '1',
    name: 'Burger King',
    rating: 4.2,
    time: '25-30 min',
    price: '$20 for two',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['American', 'Fast Food'],
    offer: '50% OFF up to $5'
  },
  {
    id: '2',
    name: 'Sushi Zen',
    rating: 4.8,
    time: '35-40 min',
    price: '$45 for two',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Japanese', 'Sushi'],
  },
  {
    id: '3',
    name: 'Green Bowl Salad',
    rating: 4.5,
    time: '15-20 min',
    price: '$15 for two',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Healthy', 'Salads'],
    offer: 'Free Delivery'
  }
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={24} color="#E23744" />
          <View>
            <Text style={styles.locationTitle}>Home</Text>
            <Text style={styles.locationAddress}>123 College Street, Campus</Text>
          </View>
          <Ionicons name="chevron-down" size={20} color="#333" style={{marginLeft: 5}}/>
        </View>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=100&h=100&q=80' }} 
          style={styles.profilePic} 
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" />
          <TextInput 
            placeholder="Restaurant name or a dish..." 
            style={styles.searchInput}
            placeholderTextColor="#888"
          />
          <View style={styles.micButton}>
            <Ionicons name="mic" size={20} color="#E23744" />
          </View>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity key={item.id} style={styles.categoryItem}>
              <View style={styles.categoryIconContainer}>
                <Ionicons name={item.icon as any} size={24} color="#333" />
              </View>
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Filters/Sorting */}
        <View style={styles.filterSection}>
          <Text style={styles.sectionTitle}>124 restaurants around you</Text>
        </View>

        {/* Restaurant List */}
        <View style={styles.restaurantList}>
          {RESTAURANTS.map((rest) => (
            <RestaurantCard key={rest.id} restaurant={rest} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 15,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1c1c1c',
  },
  locationAddress: {
    fontSize: 12,
    color: '#666',
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  micButton: {
    paddingLeft: 10,
    borderLeftWidth: 1,
    borderLeftColor: '#e0e0e0',
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#444',
  },
  filterSection: {
    paddingHorizontal: 16,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1c1c1c',
    letterSpacing: 0.5,
  },
  restaurantList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  }
});
