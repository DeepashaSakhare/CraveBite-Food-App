import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppContext } from '../context/AppContext';

const PAYMENT_METHODS = ['Credit Card', 'Debit Card', 'UPI', 'Net Banking'];

export default function PaymentScreen() {
  const navigation = useNavigation<any>();
  const { cartItems, clearCart } = useAppContext();
  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_METHODS[0]);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = () => {
    if (!cartItems.length) {
      Alert.alert('Checkout', 'Your cart is empty.');
      return;
    }
    clearCart();
    navigation.navigate('OrderSuccess');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Payment</Text>
      <Text style={styles.description}>Review your order and choose a payment method.</Text>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryRow}>Order total</Text>
        <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
      </View>
      <View style={styles.paymentMethods}>
        {PAYMENT_METHODS.map((method) => (
          <TouchableOpacity
            key={method}
            style={[styles.paymentMethod, selectedMethod === method && styles.paymentMethodSelected]}
            onPress={() => setSelectedMethod(method)}
          >
            <Text style={[styles.paymentMethodText, selectedMethod === method && styles.paymentMethodTextSelected]}>{method}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
        <Text style={styles.payButtonText}>Pay ${totalPrice.toFixed(2)}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1c1c1c',
    marginBottom: 10,
  },
  description: {
    color: '#666',
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#f8f8f8',
    borderRadius: 18,
    padding: 24,
    marginBottom: 30,
  },
  summaryRow: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  totalValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E23744',
  },
  payButton: {
    backgroundColor: '#E23744',
    borderRadius: 14,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});