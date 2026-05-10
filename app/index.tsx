import { useRouter } from 'expo-router';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../assets/hannya_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Image
            source={require('../assets/hannya_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.title}>Daily Tasks</Text>
          <Text style={styles.subtitle}>Embrace the Discipline</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/tasks')}
          >
            <Text style={styles.buttonText}>Enter Realm</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)', // Darken background slightly to make text pop
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
    borderRadius: 100, // In case it's square, to make it circular if needed, or leave it depending on asset
    borderWidth: 2,
    borderColor: '#d32f2f',
  },
  title: {
    fontFamily: 'Shojumaru',
    fontSize: 36,
    color: '#e0e0e0',
    marginBottom: 10,
    textShadowColor: '#d32f2f',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    textAlign: 'center'
  },
  subtitle: {
    fontFamily: 'Shojumaru',
    fontSize: 16,
    color: '#a0a0a0',
    marginBottom: 40,
  },
  button: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#d32f2f',
    shadowColor: '#d32f2f',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5, // for android
  },
  buttonText: {
    fontFamily: 'Shojumaru',
    color: '#e0e0e0',
    fontSize: 18,
    textTransform: 'uppercase',
  }
});
