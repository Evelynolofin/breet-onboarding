

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
        <View>
            <TouchableOpacity style={styles.backButton}
            onPress={() => router.navigate('/(tabs)')}>
                <Ionicons name='chevron-back' size={24} color={"black"}/>
            </TouchableOpacity>
        <Text>Login</Text>
        </View>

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

        <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>


      <View style={styles.footer}>
        <Text style={styles.footerText}>You don't have an account? </Text>
            <TouchableOpacity>
            <Text style={styles.createAccount}>Create Account</Text>
            </TouchableOpacity>
       </View>
    </View>
    // <SafeAreaView style={styles.container}>
    //   {/* Back Arrow */}
    //   <TouchableOpacity style={styles.backButton}
    //   onPress={() => router.navigate('/(tabs)')}
    //   >
    //     <Ionicons name="chevron-back" size={24} color="black" />
    //   </TouchableOpacity>

    //   {/* Header */}
    //   <Text style={styles.title}>Login</Text>

    //   {/* Welcome Text */}
    //   <View style={styles.headerText}>
    //     <Text style={styles.welcome}>Welcome back ✌🏽</Text>
    //     <Text style={styles.subText}>Fill out your information to get started</Text>
    //   </View>

    //   {/* Email Input */}
    //   <TextInput
    //     style={styles.input}
    //     placeholder="Email"
    //     placeholderTextColor="#9ca3af"
    //     keyboardType="email-address"
    //   />

    //   {/* Password Input */}
    //   <View style={styles.passwordContainer}>
    //     <TextInput
    //       style={[styles.input, { flex: 1, borderWidth: 0 }]}
    //       placeholder="Password"
    //       placeholderTextColor="#9ca3af"
    //       secureTextEntry={!passwordVisible}
    //     />
    //     <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
    //       <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={22} color="#9ca3af" />
    //     </TouchableOpacity>
    //   </View>

    //   {/* Forgot Password */}
    //   <TouchableOpacity style={styles.forgotPassword}>
    //     <Text style={styles.forgotText}>Forgot password?</Text>
    //   </TouchableOpacity>

    //   {/* Login Button */}
    //   <TouchableOpacity style={styles.loginButton}>
    //     <Text style={styles.loginText}>Log In</Text>
    //   </TouchableOpacity>

    //   {/* Footer */}
    //   <View style={styles.footer}>
    //     <Text style={styles.footerText}>You don’t have an account? </Text>
    //     <TouchableOpacity>
    //       <Text style={styles.createAccount}>Create Account</Text>
    //     </TouchableOpacity>
    //   </View>
    // </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
  },
  backButton: {
    marginTop: 10,
    marginBottom: 10,
  },
  title: {
    alignSelf: 'center',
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
    marginTop: 25,
  },
  footerText: {
    color: '#111827',
  },
  createAccount: {
    color: '#00a3c4',
    fontWeight: '700',
  },
});