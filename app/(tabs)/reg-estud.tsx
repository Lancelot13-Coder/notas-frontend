import { API_BASE } from '@/services/api';
import React, { useState } from 'react';
import {
    ActivityIndicator, Alert,
    ScrollView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View,
} from 'react-native';

export default function RegEstudScreen() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [celular, setCelular] = useState('');
  const [materia, setMateria] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegistrar = async () => {
    if (!cedula || !nombre || !correo || !celular || !materia) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/estudiantes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cedula, nombre, correo, celular, materia }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error al registrar');
      Alert.alert('Éxito', 'Estudiante registrado correctamente');
      setCedula(''); setNombre(''); setCorreo(''); setCelular(''); setMateria('');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'No se pudo conectar al servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        {[
          { label: 'Cédula', value: cedula, setter: setCedula, keyboard: 'numeric' as const },
          { label: 'Nombre', value: nombre, setter: setNombre },
          { label: 'Correo', value: correo, setter: setCorreo, keyboard: 'email-address' as const },
          { label: 'Celular', value: celular, setter: setCelular, keyboard: 'numeric' as const },
          { label: 'Materia', value: materia, setter: setMateria },
        ].map(({ label, value, setter, keyboard }) => (
          <View key={label} style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={setter}
              keyboardType={keyboard || 'default'}
              autoCapitalize={keyboard === 'email-address' ? 'none' : 'sentences'}
            />
          </View>
        ))}

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnRegistrar} onPress={handleRegistrar} disabled={loading}>
            {loading
              ? <ActivityIndicator color="#555" />
              : <Text style={styles.btnRegistrarText}>Registrar</Text>
            }
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#afedbd',
  },
  card: {
    backgroundColor: '#a7e2f7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#000000',
    padding: 20,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },
  label: {
    width: 70,
    fontSize: 14,
    color: '#000000',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 4,
    height: 32,
    paddingHorizontal: 8,
    fontSize: 13,
    backgroundColor: '#fff',
  },
  btnRow: {
    alignItems: 'flex-end',
    marginTop: 6,
  },
  btnRegistrar: {
    backgroundColor: '#cba7f4',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#000000',
  },
  btnRegistrarText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 14,
  },
});
