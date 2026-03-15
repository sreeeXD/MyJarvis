
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

const App = () => {
  const [status, setStatus] = useState('Ready');

  const sendMessage = async () => {
    try {
      setStatus('Sending...');
      // Replace the IP below with your actual PC IP address
      await fetch('http://192.168.0.129:3000/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Hello Jarvis! The mobile app is working!' }),
      });
      setStatus('Sent Successfully!');
    } catch (error) {
      setStatus('Error: Check IP/Server');
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Jarvis Mobile</Text>
      <View style={styles.card}>
        <Text style={styles.statusText}>Status: {status}</Text>
        <TouchableOpacity style={styles.button} onPress={sendMessage}>
          <Text style={styles.buttonText}>SAY HELLO TO PC</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#00d4ff', marginBottom: 20 },
  card: { padding: 20, borderRadius: 10, backgroundColor: '#1a1a1a', width: '80%', alignItems: 'center' },
  statusText: { color: '#fff', marginBottom: 20 },
  button: { backgroundColor: '#00d4ff', padding: 15, borderRadius: 5, width: '100%' },
  buttonText: { color: '#000', fontWeight: 'bold', textAlign: 'center' }
});

export default App;