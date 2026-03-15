import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  ImageBackground,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const FONDO = require('./assets/fondo.png');
const LOGO = require('./assets/logo.png');

export default function App() {
  const [nombreDispositivo, setNombreDispositivo] = useState('');
  const [tipoDispositivo, setTipoDispositivo] = useState('Laptop');
  const [dispositivos, setDispositivos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mensajeError, setMensajeError] = useState('');

  const registrarDispositivo = () => {
    // RF7 - Validación de datos: nombre obligatorio
    if (!nombreDispositivo.trim()) {
      setMensajeError('Debe ingresar el nombre del dispositivo');
      return;
    }
    setMensajeError('');

    setCargando(true);
    const nombre = nombreDispositivo.trim();
    const tipo = tipoDispositivo;

    setTimeout(() => {
      const nuevoDispositivo = {
        id: Date.now().toString(),
        nombre,
        tipo,
      };
      setDispositivos((prev) => [nuevoDispositivo, ...prev]);
      setNombreDispositivo('');
      setTipoDispositivo('Laptop');
      setCargando(false);
    }, 1500);
  };

  // RF5 - Eliminación directa (sin Alert para evitar fallos en web/Android)
  const eliminarDispositivo = (id) => {
    setDispositivos((prev) => prev.filter((d) => d.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemLista}>
      <Text style={styles.textoItem} numberOfLines={1}>
        {item.tipo} – {item.nombre}
      </Text>
      <TouchableOpacity
        style={styles.botonEliminar}
        onPress={() => eliminarDispositivo(item.id)}
        activeOpacity={0.7}
      >
        <Text style={styles.textoBotonEliminar}>Eliminar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.contenedor}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ImageBackground source={FONDO} style={styles.fondo} resizeMode="cover">
        <View style={styles.overlay} />
        <ScrollView
          contentContainerStyle={styles.scrollContenido}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* RF1 - Encabezado: logo CECAR y título */}
          <View style={styles.header}>
            <View style={styles.logoWrapper}>
              <Image source={LOGO} style={styles.logo} resizeMode="contain" />
            </View>
            <Text style={styles.titulo}>Control de Equipos en Laboratorio</Text>
          </View>

          {/* RF8 - Contenido organizado con Flexbox */}
          <View style={styles.card}>
            <View style={styles.seccion}>
              <Text style={styles.etiqueta}>Nombre del dispositivo</Text>
              <TextInput
                style={styles.input}
                placeholder="Ej: Dell XPS, HP EliteDesk, Lenovo ThinkPad"
                placeholderTextColor="rgba(0,0,0,0.4)"
                value={nombreDispositivo}
                onChangeText={(text) => {
                  setNombreDispositivo(text);
                  setMensajeError('');
                }}
                editable={!cargando}
              />
              {mensajeError ? (
                <Text style={styles.mensajeError}>{mensajeError}</Text>
              ) : null}
            </View>

            <View style={styles.seccion}>
              <Text style={styles.etiqueta}>Tipo de dispositivo</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={tipoDispositivo}
                  onValueChange={setTipoDispositivo}
                  style={styles.picker}
                  enabled={!cargando}
                >
                  <Picker.Item label="Laptop" value="Laptop" />
                  <Picker.Item label="PC" value="PC" />
                  <Picker.Item label="Servidor" value="Servidor" />
                </Picker>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.boton, cargando && styles.botonDeshabilitado]}
              onPress={registrarDispositivo}
              disabled={cargando}
              activeOpacity={0.7}
            >
              {cargando ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.textoBoton}>Registrar dispositivo</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* RF6 - Contador */}
          <View style={styles.contadorContainer}>
            <Text style={styles.contador}>
              Total de dispositivos registrados: {dispositivos.length}
            </Text>
          </View>

          {/* RF4, RF5, RF9 - Lista FlatList + indicador vacío */}
          <View style={styles.seccionLista}>
            <Text style={styles.subtitulo}>Dispositivos registrados</Text>

            {dispositivos.length === 0 ? (
              <View style={styles.indicadorVacio}>
                <Text style={styles.textoIndicadorVacio}>
                  No hay dispositivos registrados en el sistema
                </Text>
              </View>
            ) : (
              <FlatList
                data={dispositivos}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                style={styles.lista}
              />
            )}
          </View>
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
  },
  fondo: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  scrollContenido: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 50,
    paddingBottom: 40,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    paddingVertical: 16,
  },
  logoWrapper: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 12,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  logo: {
    width: 120,
    height: 56,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  card: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  seccion: {
    width: '100%',
    marginBottom: 18,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a2634',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  mensajeError: {
    color: '#c0392b',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '500',
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
    width: '100%',
  },
  boton: {
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 8,
    minHeight: 50,
  },
  botonDeshabilitado: {
    backgroundColor: '#95a5a6',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  contadorContainer: {
    width: '100%',
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contador: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a5276',
  },
  seccionLista: {
    width: '100%',
    flex: 1,
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  indicadorVacio: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    padding: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoIndicadorVacio: {
    color: '#5d6d7e',
    fontSize: 15,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  lista: {
    width: '100%',
  },
  itemLista: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 14,
    marginBottom: 10,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#27ae60',
  },
  textoItem: {
    flex: 1,
    fontSize: 15,
    color: '#2c3e50',
    marginRight: 10,
  },
  botonEliminar: {
    backgroundColor: '#c0392b',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  textoBotonEliminar: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});
