 
import { StyleSheet, Text, View, Image } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={styles.container}>
      <Image 
        source={ require('./assets/flores.png') } 
        style={styles.image}
      />

      <Text style={styles.text}>
        Bem-vindo ao aplicativo CartoonDont
      </Text>

      <Link href="/sobre" style={styles.button}>
        Ir para Sobre
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    fontSize: 16,
    color: 'blue',
  },
});