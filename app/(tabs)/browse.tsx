import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const listings = [
  { id: '1', title: 'iPhone 13 Pro', price: '$850', location: 'New York' },
  { id: '2', title: 'MacBook Air M2', price: '$950', location: 'Los Angeles' },
  { id: '3', title: 'Sony Headphones', price: '$120', location: 'Chicago' },
  { id: '4', title: 'Nike Sneakers', price: '$85', location: 'Miami' },
  { id: '5', title: 'Gaming Chair', price: '$150', location: 'Seattle' },
];

export default function BrowseScreen() {
  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.listingCard}>
      <View style={styles.listingImage}>
        <Ionicons name="image" size={50} color="#ccc" />
      </View>
      <View style={styles.listingInfo}>
        <Text style={styles.listingTitle}>{item.title}</Text>
        <Text style={styles.listingPrice}>{item.price}</Text>
        <Text style={styles.listingLocation}>
          <Ionicons name="location" size={12} /> {item.location}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Browse Listings</Text>
        <Text style={styles.subtitle}>Find amazing deals near you</Text>
      </View>
      
      <FlatList
        data={listings}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  list: {
    padding: 15,
  },
  listingCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listingImage: {
    width: 80,
    height: 80,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  listingInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  listingTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },
  listingPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  listingLocation: {
    fontSize: 14,
    color: '#666',
  },
});