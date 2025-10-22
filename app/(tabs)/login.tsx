

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent/>
      <View style={styles.content}>
            <TouchableOpacity style={styles.backButton}
            onPress={() => router.navigate('/(tabs)')}>
                <Ionicons name='chevron-back' size={24} color={"black"}/>
            </TouchableOpacity>
          <Text style={styles.title}>Login</Text>
            <TouchableOpacity>
              <Ionicons name='headset' size={24} color={"black"}/>
            </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <View style={styles.headerText}>
            <Text style={styles.welcome}>Welcome back ✌🏽</Text>
            <Text style={styles.subText}>Fill out your information to get started</Text>
        </View>

        <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9ca3af"
            keyboardType="email-address"
        />
        <View style={styles.passwordContainer}>
            <TextInput
            style={[styles.input2, { flex: 1, borderWidth: 0 }]}
            placeholder="Password"
            placeholderTextColor="#9ca3af"
            secureTextEntry={!passwordVisible}
        />
            <TouchableOpacity style={styles.eye} onPress={() => setPasswordVisible(!passwordVisible)}>
                <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={22} color="#9ca3af" />
            </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.forgotPassword}
          onPress={() => router.navigate('/(tabs)/forgetPassword')}
        >
            <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

      <View style={styles.content2}>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>


        <View style={styles.footer}>
          <Text style={styles.footerText}>You don't have an account? </Text>
              <TouchableOpacity onPress={() => router.navigate('/(tabs)/country')}>
              <Text style={styles.createAccount}>Create Account</Text>
              </TouchableOpacity>
        </View>
      </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
  },
  content:{
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",
    marginTop: 40,
    borderBottomWidth:1,
    paddingHorizontal: 25,
    paddingBottom: 10,
    borderBottomColor: '#eaecefff',
  },
  backButton: {
    marginTop: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  headerText: {
    marginTop: 40,
  },
  welcome: {
    fontSize: 22,
    fontWeight: '700',
    color: '#6b7280',
  },
  subText: {
    fontSize: 15,
    color: '#9ca3af',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginTop: 25,
    fontSize: 16,
    color: '#111827',
  },
  input2: {
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 16,
    color: '#111827',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    marginTop: 25,
    fontSize: 16,
    color: '#111827',
  },
  eye:{
    paddingHorizontal: 15,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  forgotText: {
    color: '#00a3c4',
    fontWeight: '600',
  },
  content2: {
    marginTop: 220,
  },
  loginButton: {
    backgroundColor: '#9ca3af',
    borderRadius: 30,
    alignItems: 'center',
    paddingVertical: 15,
    marginTop: 40,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#111827',
  },
  createAccount: {
    color: '#00a3c4',
    fontWeight: '700',
  },
});