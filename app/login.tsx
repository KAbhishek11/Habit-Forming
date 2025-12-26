import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function OnboardingScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = () => {
    // Basic UI logic - skip validation as requested
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.title}>{isLogin ? 'Welcome back' : 'Create Account'}</Text>
        <Text style={styles.subtitle}>
          {isLogin 
            ? 'Enter your credentials to access your habits' 
            : 'Join us to start building your new routine today'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#8d96a0"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#8d96a0"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>{isLogin ? 'Sign In' : 'Sign Up'}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.toggleContainer} 
          onPress={() => setIsLogin(!isLogin)}
        >
          <Text style={styles.toggleText}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <Text style={styles.toggleLink}>{isLogin ? 'Sign Up' : 'Sign In'}</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010409',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  formCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#0d1117',
    padding: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e6edf3',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#8d96a0',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 32,
  },
  input: {
    width: '100%',
    height: 52,
    backgroundColor: '#161b22',
    borderRadius: 10,
    paddingHorizontal: 16,
    color: '#e6edf3',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  button: {
    width: '100%',
    height: 52,
    backgroundColor: '#238636',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  toggleContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  toggleText: {
    color: '#8d96a0',
    fontSize: 14,
  },
  toggleLink: {
    color: '#388bfd',
    fontWeight: '600',
  },
});
