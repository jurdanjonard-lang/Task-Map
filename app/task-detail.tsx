import { View, Text, StyleSheet, ActivityIndicator, ImageBackground } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { getTaskById, Task } from '../lib/database';

export default function TaskDetail() {
  const { id } = useLocalSearchParams();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getTaskById(Number(id)).then((data) => {
        setTask(data);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <ImageBackground source={require('../assets/hannya_background.png')} style={styles.background}>
        <View style={[styles.overlay, { justifyContent: 'center', alignItems: 'center' }]}>
          <ActivityIndicator size="large" color="#d32f2f" />
        </View>
      </ImageBackground>
    );
  }

  if (!task) {
    return (
      <ImageBackground source={require('../assets/hannya_background.png')} style={styles.background}>
        <View style={styles.overlay}>
          <View style={styles.container}>
            <Text style={styles.errorText}>Task not found in the realm.</Text>
          </View>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground 
      source={require('../assets/hannya_background.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.label}>Scroll ID:</Text>
          <Text style={styles.value}>{task.id}</Text>

          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{task.title}</Text>

          <Text style={styles.label}>Details:</Text>
          <Text style={styles.value}>{task.description}</Text>

          <Text style={styles.label}>Seal Status:</Text>
          <Text style={styles.value}>{task.status}</Text>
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
    backgroundColor: 'rgba(0,0,0,0.6)', 
  },
  container: { flex: 1, padding: 20 },
  label: { fontFamily: 'Shojumaru', fontSize: 16, color: '#d32f2f', marginTop: 15 },
  value: { 
    fontFamily: 'Shojumaru',
    fontSize: 18, 
    color: '#e0e0e0', 
    marginTop: 5, 
    backgroundColor: 'rgba(30, 30, 30, 0.8)', 
    padding: 15, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#444' 
  },
  errorText: { fontFamily: 'Shojumaru', fontSize: 18, color: '#d32f2f', textAlign: 'center', marginTop: 50 }
});
