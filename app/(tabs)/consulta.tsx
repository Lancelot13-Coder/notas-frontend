import { API_BASE } from '@/services/api';
import React, { useState } from 'react';
import {
    ActivityIndicator, Alert,
    ScrollView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View,
} from 'react-native';

interface StudentGrades {
  materia: string;
  nota1: number;
  nota2: number;
  nota3: number;
  nota4: number;
  definitiva: number;
}

export default function ConsultaScreen() {
  const [cedula, setCedula] = useState('');
  const [nombre, setNombre] = useState('');
  const [result, setResult] = useState<StudentGrades | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsultar = async () => {
    if (!cedula.trim() && !nombre.trim()) {
      Alert.alert('Error', 'Ingrese cédula o nombre para consultar');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const params = new URLSearchParams();
      if (cedula.trim()) params.append('cedula', cedula.trim());
      if (nombre.trim()) params.append('nombre', nombre.trim());
      const res = await fetch(`${API_BASE}/estudiantes/consulta?${params}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error al consultar');
      setResult(data);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'No se pudo conectar al servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.field}>
          <Text style={styles.label}>Cédula</Text>
          <TextInput
            style={styles.input}
            value={cedula}
            onChangeText={setCedula}
            placeholder=""
            keyboardType="numeric"
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Nombre:</Text>
          <TextInput
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
            placeholder=""
          />
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnConsultar} onPress={handleConsultar} disabled={loading}>
            {loading
              ? <ActivityIndicator color="#555" />
              : <Text style={styles.btnConsultarText}>Consultar</Text>
            }
          </TouchableOpacity>
        </View>

        <View style={styles.resultBox}>
          {result ? (
            <>
              <Text style={styles.resultLine}>Materia: {result.materia}</Text>
              <Text style={styles.resultLine}>Nota1: {result.nota1}</Text>
              <Text style={styles.resultLine}>Nota2: {result.nota2}</Text>
              <Text style={styles.resultLine}>Nota3: {result.nota3}</Text>
              <Text style={styles.resultLine}>Nota4: {result.nota4}</Text>
              <Text style={styles.resultLine}>Definitva: {result.definitiva}</Text>
            </>
          ) : (
            <>
              <Text style={styles.resultLine}>Materia: XXXX</Text>
              <Text style={styles.resultLine}>Nota1: XXXX</Text>
              <Text style={styles.resultLine}>Nota2: XXXX</Text>
              <Text style={styles.resultLine}>Nota3: XXXX</Text>
              <Text style={styles.resultLine}>Nota4: XXXX</Text>
              <Text style={styles.resultLine}>Definitva: XXXX</Text>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f3eec4',
  },
  card: {
    backgroundColor: '#acd5f1',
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
    backgroundColor: '#ffffff',
  },
  btnRow: {
    alignItems: 'flex-end',
    marginBottom: 18,
  },
  btnConsultar: {
    backgroundColor: '#d8b5f0',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#000000',
  },
  btnConsultarText: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 14,
  },
  resultBox: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 4,
    padding: 12,
    gap: 4,
  },
  resultLine: {
    fontSize: 13,
    color: '#000000',
    marginBottom: 2,
  },
});
