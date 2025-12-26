import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function ProfileScreen() {
  const router = useRouter();

  const profileOptions = [
    { icon: 'person.fill', label: 'Edit Profile', color: '#388bfd' },
    { icon: 'bell.fill', label: 'Notifications', color: '#bc8cff' },
    { icon: 'lock.fill', label: 'Privacy & Security', color: '#3fb950' },
    { icon: 'gearshape.fill', label: 'Settings', color: '#8d96a0' },
    { icon: 'questionmark.circle.fill', label: 'Help & Support', color: '#8d96a0' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol name="chevron.left" size={24} color="#e6edf3" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.userName}>John Doe</Text>
        <Text style={styles.userEmail}>john.doe@example.com</Text>
      </View>

      <View style={styles.optionsSection}>
        {profileOptions.map((option, index) => (
          <TouchableOpacity key={index} style={styles.optionRow}>
            <View style={[styles.iconContainer, { backgroundColor: option.color + '20' }]}>
              <IconSymbol name={option.icon as any} size={20} color={option.color} />
            </View>
            <Text style={styles.optionLabel}>{option.label}</Text>
            <IconSymbol name="chevron.right" size={16} color="#30363d" />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={() => router.replace('/login')}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010409',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e6edf3',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#161b22',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#30363d',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#388bfd',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e6edf3',
  },
  userEmail: {
    fontSize: 14,
    color: '#8d96a0',
    marginTop: 4,
  },
  optionsSection: {
    paddingHorizontal: 20,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0d1117',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    color: '#e6edf3',
    fontWeight: '500',
  },
  logoutButton: {
    margin: 20,
    marginTop: 40,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f85149',
    alignItems: 'center',
    marginBottom: 60,
  },
  logoutText: {
    color: '#f85149',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
