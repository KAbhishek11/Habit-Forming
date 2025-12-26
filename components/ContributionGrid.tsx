import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';

interface ContributionGridProps {
  data: boolean[];
  color: string;
  onToggle: (index: number) => void;
}

export default function ContributionGrid({ data, color, onToggle }: ContributionGridProps) {
  return (
    <View style={styles.grid}>
      {data.map((completed, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => onToggle(index)}
          style={[
            styles.square,
            { backgroundColor: completed ? color : '#161b22' },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-between',
  },
  square: {
    width: '12%', // Roughly 7-8 squares per row
    aspectRatio: 1,
    marginVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#30363d',
  },
});
