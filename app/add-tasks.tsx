import { View, Text, TextInput, Alert, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { addTask } from '../lib/database';

export default function AddTasks() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  const handleSave = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Error', 'The scroll is incomplete');
      return;
    }
    try {
      await addTask(title, description, status);
      Alert.alert('Success', 'Task summoned successfully');
      setTitle('');
      setDescription('');
      setStatus('Pending');
      router.push('/tasks');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to summon task');
    }
  };

  return (
    <ImageBackground 
      source={require('../assets/hannya_background.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.label}>Summon Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Enter the name"
            placeholderTextColor="#888"
          />

          <Text style={styles.label}>Scroll Details</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the task"
            placeholderTextColor="#888"
            multiline
          />

          <Text style={styles.label}>Seal Status</Text>
          <View style={styles.statusContainer}>
            {['Pending', 'In Progress', 'Completed'].map((s) => (
              <TouchableOpacity key={s} onPress={() => setStatus(s)} style={styles.statusButton}>
                <Text style={[styles.statusOption, status === s && styles.statusSelected]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Seal Task</Text>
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
    backgroundColor: 'rgba(0,0,0,0.6)', 
  },
  container: { flex: 1, padding: 20 },
  label: { fontFamily: 'Shojumaru', fontSize: 16, marginBottom: 8, color: '#d32f2f' },
  input: {
    backgroundColor: 'rgba(30, 30, 30, 0.8)',
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
    color: '#e0e0e0',
    fontFamily: 'Shojumaru',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  statusContainer: { flexDirection: 'row', marginBottom: 30, justifyContent: 'space-between' },
  statusButton: { flex: 1, marginHorizontal: 5 },
  statusOption: {
    fontFamily: 'Shojumaru',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(30, 30, 30, 0.8)',
    textAlign: 'center',
    color: '#a0a0a0',
  },
  statusSelected: {
    backgroundColor: '#d32f2f',
    color: '#fff',
    borderColor: '#d32f2f',
  },
  saveButton: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#d32f2f',
    alignItems: 'center',
  },
  saveButtonText: {
    fontFamily: 'Shojumaru',
    color: '#e0e0e0',
    fontSize: 18,
    textTransform: 'uppercase',
  }
});
