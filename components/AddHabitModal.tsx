import React, { useState } from 'react';
import { Modal, StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { IconSymbol } from '@/components/ui/IconSymbol';

interface AddHabitModalProps {
  isVisible: boolean;
  onClose: () => void;
  onAdd: (habit: { name: string, color: string }) => void;
}

const COLORS = ['#238636', '#bc8cff', '#3fb950', '#388bfd', '#ff7b72', '#d29922'];

export default function AddHabitModal({ isVisible, onClose, onAdd }: AddHabitModalProps) {
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const handleAdd = () => {
    if (name.trim()) {
      onAdd({ name, color: selectedColor });
      setName('');
      onClose();
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>New Habit</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <IconSymbol name={"add" as any} size={24} color="#8d96a0" style={{ transform: [{ rotate: '45deg' }] }} />
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>What do you want to track?</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Morning Run, Reading..."
              placeholderTextColor="#8d96a0"
              value={name}
              onChangeText={setName}
              autoFocus
            />

            <Text style={styles.label}>Pick a color</Text>
            <View style={styles.colorGrid}>
              {COLORS.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorOption,
                    { backgroundColor: color },
                    selectedColor === color && styles.selectedColor,
                  ]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleAdd}>
              <Text style={styles.submitButtonText}>Create Habit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalView: {
    backgroundColor: '#0d1117',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#30363d',
    borderBottomWidth: 0,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e6edf3',
  },
  closeButton: {
    padding: 4,
  },
  form: {
    gap: 20,
  },
  label: {
    fontSize: 14,
    color: '#8d96a0',
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 8,
    padding: 16,
    color: '#e6edf3',
    fontSize: 16,
  },
  colorGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorOption: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedColor: {
    borderColor: '#ffffff',
    transform: [{ scale: 1.1 }],
  },
  submitButton: {
    backgroundColor: '#238636',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
