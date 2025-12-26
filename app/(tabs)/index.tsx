import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import ContributionGrid from '@/components/ContributionGrid';
import { IconSymbol } from '@/components/ui/IconSymbol';

const INITIAL_HABITS = [
  { id: '1', name: 'Exercise', color: '#238636', data: Array(30).fill(false) },
  { id: '2', name: 'Reading', color: '#bc8cff', data: Array(30).fill(false) },
  { id: '3', name: 'Meditation', color: '#3fb950', data: Array(30).fill(false) },
  { id: '4', name: 'Hydration', color: '#388bfd', data: Array(30).fill(false) },
];

export default function HomeScreen() {
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const router = useRouter();

  const toggleDay = (habitId: string, dayIndex: number) => {
    setHabits(prevHabits =>
      prevHabits.map(habit =>
        habit.id === habitId
          ? {
              ...habit,
              data: habit.data.map((d, i) => (i === dayIndex ? !d : d)),
            }
          : habit
      )
    );
  };

  const completedToday = habits.filter(h => h.data[29]).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>My Habits</Text>
          <TouchableOpacity 
            onPress={() => router.push('/profile')}
            style={styles.profileIconButton}
          >
            <View style={styles.profileIcon}>
              <IconSymbol name="person.crop.circle.fill" size={32} color="#388bfd" />
            </View>
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>Build routines that will lead you to success</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#388bfd' }]}>{habits.length}</Text>
            <Text style={styles.statLabel}>Total Habits</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#3fb950' }]}>{completedToday}</Text>
            <Text style={styles.statLabel}>Completed Today</Text>
          </View>
        </View>
      </View>
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity style={styles.createButton}>
          <Text style={styles.createButtonText}>+ Create New Habit</Text>
        </TouchableOpacity>

        {habits.map(habit => {
          const daysDone = habit.data.filter(Boolean).length;
          return (
            <View key={habit.id} style={styles.habitCard}>
              <View style={styles.habitInfo}>
                <View style={styles.habitHeaderRow}>
                  <Text style={styles.habitName}>{habit.name}</Text>
                  <Text style={styles.daysDoneText}>{daysDone} days done</Text>
                </View>
                <ContributionGrid
                  data={habit.data}
                  color={habit.color}
                  onToggle={(index) => toggleDay(habit.id, index)}
                />
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010409',
  },
  header: {
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#010409',
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
    zIndex: 10,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e6edf3',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileIconButton: {
    padding: 4,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#161b22',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#30363d',
  },
  subtitle: {
    fontSize: 14,
    color: '#8d96a0',
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
  },
  statBox: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: '#8d96a0',
  },
  createButton: {
    margin: 16,
    padding: 16,
    backgroundColor: '#161b22',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#30363d',
    alignItems: 'center',
  },
  createButtonText: {
    color: '#388bfd',
    fontWeight: '600',
  },
  habitCard: {
    margin: 16,
    padding: 20,
    backgroundColor: '#0d1117',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#30363d',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e6edf3',
  },
  habitHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  daysDoneText: {
    fontSize: 12,
    color: '#8d96a0',
    fontWeight: '500',
  },
});
