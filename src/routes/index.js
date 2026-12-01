import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import LoginScreen from '../LoginScreen';
import HomeScreen from '../HomeScreen';
import UserScreen from '../UserScreen';
import CadastrarPedidoScreen from '../CadastrarPedidos';
import SplashScreen from '../SplashScreen';
import CadastroScreen from '../CadastroScreen';
import CatalogoScreen from '../CatalogoScreen';
import CadastrarProdutoScreen from '../CadastrarProdutoScreen';

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0284C7', 
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerTitleAlign: 'center',
      }}
    ><Stack.Screen
        name="Catalogo"
        component={CatalogoScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CadastrarProdutoScreen"
        component={CadastrarProdutoScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Cadastro"
        component={CadastroScreen}
        options={{headerShown: false}}
      />
<Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{ headerShown: false }}
      />


      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ 
    title: 'Bem-vindo', 
    headerShown: false 
  }}
      />

      {/* Tela Home com envio do userId para a UserScreen */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation, route }) => {
          // Captura o usuario enviado pela LoginScreen
          const usuarioLogado = route.params?.usuario;

          return {
            title: 'Painel Principal',
            headerRight: () => (
              <View style={styles.headerAcoes}>
                {/* Repassa o userId recebido para a UserScreen */}
                <TouchableOpacity 
                  onPress={() => navigation.navigate('UserScreen', { userId: usuarioLogado?.id })}
                  style={styles.iconBotao}
                >
                  <Image
                    source={require('../../assets/favicon.png')}
                    style={styles.iconeAsset}
                  />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => alert('Home')} style={styles.iconBotao}>
                  <Ionicons name="home" size={22} color="#FFFFFF" />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => alert('Notificações')} style={styles.iconBotao}>
                  <Image
                    source={require('../../assets/favicon.png')}
                    style={styles.iconeAsset}
                  />
                </TouchableOpacity>
              </View>
            ),
          };
        }}
      />

      {/* Tela de Perfil */}
      <Stack.Screen
        name="UserScreen"
        component={UserScreen}
        options={{ title: 'Meu Perfil' }}
      />

         {/* Tela de Cadastro de pedidos */}
      <Stack.Screen
      name="CadastrarPedidoScreen"
      component={CadastrarPedidoScreen}
      options={{ title: 'Cadastrar Pedido' }}
      />

    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerTituloContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTexto: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerAcoes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBotao: {
    padding: 6,
    marginLeft: 8,
  },
  iconeAsset: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
});