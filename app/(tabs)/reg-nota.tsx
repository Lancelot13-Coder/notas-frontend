import { API_BASE } from '@/services/api';
import React, { useState } from 'react';
import {
    ActivityIndicator, Alert,
    ScrollView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View,
} from 'react-native';

export default function RegNotaScreen() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');
  const [nota3, setNota3] = useState('');
  const [nota4, setNota4] = useState('');
  const [definitiva, setDefinitiva] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsultar = async () => {
    if (!cedula.trim()) {
      Alert.alert('Error', 'Ingrese la cédula del estudiante');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/estudiantes/consulta?cedula=${cedula.trim()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Estudiante no encontrado');
      setNombre(data.nombre || '');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  const calcularDefinitiva = () => {
    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);
    const n3 = parseFloat(nota3);
    const n4 = parseFloat(nota4);
    if ([n1, n2, n3, n4].some(isNaN)) {
      Alert.alert('Error', 'Ingrese las 4 notas para calcular');
      return;
    }
    const def = ((n1 + n2 + n3 + n4) / 4).toFixed(2);
    setDefinitiva(def);
  };

  const handleGuardar = async () => {
    if (!cedula || !nota1 || !nota2 || !nota3 || !nota4) {
      Alert.alert('Error', 'Complete cédula y todas las notas');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/notas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cedula,
          nota1: parseFloat(nota1),
          nota2: parseFloat(nota2),
          nota3: parseFloat(nota3),
          nota4: parseFloat(nota4),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error al guardar');
      Alert.alert('Éxito', 'Notas guardadas correctamente');
      setNota1(''); setNota2(''); setNota3(''); setNota4('');
      setDefinitiva(null);
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerFields}>
          <View style={styles.field}>
            <Text style={styles.label}>Cédula</Text>
            <TextInput
              style={styles.input}
              value={cedula}
              onChangeText={setCedula}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Nombre</Text>
            <TextInput
              style={styles.input}
              value={nombre}
              onChangeText={setNombre}
              editable={false}
              placeholder="(auto)"
              placeholderTextColor="#aaa"
            />
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.btnConsultar} onPress={handleConsultar} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#555" size="small" />
                : <Text style={styles.btnConsultarText}>Consultar</Text>
              }
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.notasBox}>
          {[
            { label: 'Nota 1', value: nota1, setter: setNota1 },
            { label: 'Nota 2', value: nota2, setter: setNota2 },
            { label: 'Nota 3', value: nota3, setter: setNota3 },
            { label: 'Nota 4', value: nota4, setter: setNota4 },
          ].map(({ label, value, setter }) => (
            <View key={label} style={styles.field}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                style={styles.input}
                value={value}
                onChangeText={setter}
                keyboardType="decimal-pad"
              />
            </View>
          ))}

          <View style={styles.bottomRow}>
            <View style={styles.defBox}>
              <Text style={styles.defText}>{definitiva ?? 'XXXX'}</Text>
            </View>
            <TouchableOpacity style={styles.btnDef} onPress={calcularDefinitiva}>
              <Text style={styles.btnDefText}>Definitiva</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnGuardar} onPress={handleGuardar} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#555" size="small" />
                : <Text style={styles.btnGuardarText}>Guardar</Text>
              }
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5c783',
  },
  card: {
    backgroundColor: '#aab8e9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#000000',
    padding: 20,
    gap: 16,
  },
  headerFields: {
    gap: 6,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  label: {
    width: 64,
    fontSize: 14,
    color: '#000000',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 4,
    height: 30,
    paddingHorizontal: 8,
    fontSize: 13,
    backgroundColor: '#fff',
  },
  btnRow: {
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  btnConsultar: {
    backgroundColor: '#ccaff4',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#000000',
  },
  btnConsultarText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 13,
  },
  notasBox: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 10,
    padding: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  defBox: {
    flex: 1,
    backgroundColor: '#ccf4e1',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#020202',
  },
  defText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 13,
  },
  btnDef: {
    flex: 1,
    backgroundColor: '#d5f198',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000000',
  },
  btnDefText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 13,
  },
  btnGuardar: {
    flex: 1,
    backgroundColor: '#a1f4f4',
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000000',
  },
  btnGuardarText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 13,
  },
});
