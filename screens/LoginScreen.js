import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  CheckBox,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [lembrarSenha, setLembrarSenha] = useState(false);

  return (
    <View style={styles.container}>
      {/* Voltar */}
      <TouchableOpacity style={styles.backButton}>
        <Icon name="arrow-left" size={24} color="#2C3A4A" />
      </TouchableOpacity>

      <Text style={styles.title}>Acesse</Text>
      <Text style={styles.subtitle}>com E-mail e senha</Text>

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu E-mail"
        placeholderTextColor="#9DA3B4"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Senha</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Digite sua senha"
          placeholderTextColor="#9DA3B4"
          secureTextEntry={!mostrarSenha}
          value={senha}
          onChangeText={setSenha}
        />
        <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
          <Icon
            name={mostrarSenha ? 'eye' : 'eye-off'}
            size={24}
            color="#9DA3B4"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.optionsRow}>
        <View style={styles.checkboxContainer}>
          <CheckBox
            value={lembrarSenha}
            onValueChange={setLembrarSenha}
            tintColors={{ true: '#00C853', false: '#9DA3B4' }}
          />
          <Text style={styles.checkboxLabel}>Lembrar senha</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Acessar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.registerButton}>
          <Text style={styles.registerButtonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dividerContainer}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Ou continue com</Text>
        <View style={styles.dividerLine} />
      </View>

      <View style={styles.socialButtonsRow}>
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={{ uri: 'https://img.icons8.com/color/48/000000/google-logo.png' }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={{ uri: 'https://img.icons8.com/color/48/000000/facebook-new.png' }}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F6F9',
  },
  backButton: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3A4A',
  },
  subtitle: {
    color: '#9DA3B4',
    marginBottom: 30,
  },
  label: {
    color: '#9DA3B4',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#DDE1E6',
    height: 48,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
    color: '#2C3A4A',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxLabel: {
    marginLeft: 8,
    color: '#9DA3B4',
  },
  forgotPassword: {
    color: '#007AFF',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  loginButton: {
    backgroundColor: '#00C853',
    flex: 1,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  registerButton: {
    borderWidth: 1,
    borderColor: '#00C853',
    flex: 1,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#00C853',
    fontWeight: 'bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#CED4DA',
  },
  dividerText: {
    marginHorizontal: 10,
    color: '#9DA3B4',
  },
  socialButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialButton: {
    marginHorizontal: 20,
  },
  socialIcon: {
    width: 48,
    height: 48,
  },
});
