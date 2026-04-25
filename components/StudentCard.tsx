import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StudentCardProps {
  materia: string;
  nota1: number | string;
  nota2: number | string;
  nota3: number | string;
  nota4: number | string;
  definitiva: number | string;
}

export default function StudentCard({
  materia,
  nota1,
  nota2,
  nota3,
  nota4,
  definitiva,
}: StudentCardProps) {
  const getDefColor = () => {
    const val = parseFloat(String(definitiva));
    if (isNaN(val)) return Colors.textPrimary;
    if (val >= 3.0) return Colors.success;
    return '#B71C1C'; // rojo si pierde
  };

  const rows = [
    { label: 'Materia', value: materia },
    { label: 'Nota1',   value: nota1 },
    { label: 'Nota2',   value: nota2 },
    { label: 'Nota3',   value: nota3 },
    { label: 'Nota4',   value: nota4 },
  ];

  return (
    <View style={styles.box}>
      {rows.map(({ label, value }) => (
        <Text key={label} style={styles.line}>
          <Text style={styles.labelText}>{label}: </Text>
          {String(value ?? 'XXXX')}
        </Text>
      ))}
      <Text style={[styles.line, { color: getDefColor(), fontWeight: '700' }]}>
        <Text style={styles.labelText}>Definitva: </Text>
        {String(definitiva ?? 'XXXX')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: 4,
    padding: 12,
    backgroundColor: Colors.white,
    gap: 4,
  },
  line: {
    fontSize: 13,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  labelText: {
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});