import { Colors } from '@/constants/Colors';
import React from 'react';
import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from 'react-native';

interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
  placeholder?: string;
  labelWidth?: number;
}

export default function InputField({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
  editable = true,
  placeholder = '',
  labelWidth = 70,
}: InputFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { width: labelWidth }]}>{label}</Text>
      <TextInput
        style={[styles.input, !editable && styles.inputDisabled]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        editable={editable}
        placeholder={placeholder}
        placeholderTextColor={Colors.textMuted}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: Colors.textPrimary,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: 4,
    height: 32,
    paddingHorizontal: 8,
    fontSize: 13,
    backgroundColor: Colors.white,
    color: Colors.textPrimary,
  },
  inputDisabled: {
    backgroundColor: '#f0f0f0',
    color: Colors.textMuted,
  },
});
