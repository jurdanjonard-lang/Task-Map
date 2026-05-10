import { View, Text, FlatList, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useState, useCallback } from 'react';
import { getTasks, deleteTask, Task } from '../lib/database';
import { FontAwesome } from '@expo/vector-icons';

export default function Tasks() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    loadTasks();
  };

  const renderItem = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={styles.taskCard}
      onPress={() => router.push({ pathname: '/task-detail', params: { id: item.id } })}
    >
      <View style={styles.taskInfo}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskStatus}>{item.status}</Text>
      </View>
      <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
        <FontAwesome name="trash" size={24} color="#d32f2f" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ImageBackground 
      source={require('../assets/hannya_background.png')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={() => router.push('/add-tasks')}
          >
            <Text style={styles.addButtonText}>Summon Task</Text>
          </TouchableOpacity>
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={<Text style={styles.emptyText}>The realm is empty. Summon a task.</Text>}
          />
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
  container: { flex: 1, padding: 15 },
  addButton: { 
    marginBottom: 15,
    backgroundColor: 'transparent',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#d32f2f',
  },
  addButtonText: {
    fontFamily: 'Shojumaru',
    color: '#e0e0e0',
    fontSize: 16,
  },
  listContainer: { paddingBottom: 20 },
  taskCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 30, 30, 0.8)',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#d32f2f',
  },
  taskInfo: { flex: 1 },
  taskTitle: { fontFamily: 'Shojumaru', fontSize: 18, color: '#e0e0e0' },
  taskStatus: { fontFamily: 'Shojumaru', fontSize: 12, color: '#a0a0a0', marginTop: 4 },
  deleteButton: { padding: 5 },
  emptyText: { fontFamily: 'Shojumaru', textAlign: 'center', marginTop: 20, fontSize: 16, color: '#a0a0a0' }
});
