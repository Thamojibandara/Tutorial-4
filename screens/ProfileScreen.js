import React from 'react';
import {
  View, Text, Image, StyleSheet,
  TouchableOpacity, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.avatarWrapper}>
          <Image source={require('../assets/avatar.jpg')} style={styles.avatar} />
          <Ionicons name="checkmark" size={44} color="#22c55e" style={styles.check} />
        </View>

        <View style={styles.divider} />

        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>Nethmini</Text>

        <Text style={styles.label}>Email</Text>
        <View style={styles.row}>
          <Ionicons name="mail" size={18} color="#000" />
          <Text style={[styles.value, styles.rowText]}>nethmini.nsbm.ac.lk</Text>
        </View>

        <Text style={styles.label}>Points</Text>
        <View style={styles.row}>
          <Ionicons name="star" size={18} color="#000" />
          <Text style={[styles.value, styles.rowText]}>0</Text>
        </View>

        <TouchableOpacity style={styles.fab} onPress={() => console.log('Add pressed')}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  header: { backgroundColor: '#000', paddingVertical: 14, alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  body: { flex: 1, backgroundColor: '#f2f2f2', padding: 16 },
  avatarWrapper: {
    alignSelf: 'center', width: 110, height: 110, borderRadius: 55,
    backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginTop: 4,
  },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  check: { position: 'absolute', bottom: 0, right: 8 },
  divider: { height: 1.5, backgroundColor: '#000', marginVertical: 14 },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 12 },
  value: { fontSize: 14, color: '#222', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowText: { marginLeft: 8, marginTop: 0 },
  fab: {
    position: 'absolute', right: 20, bottom: 20, width: 52, height: 52,
    borderRadius: 26, backgroundColor: '#000', alignItems: 'center',
    justifyContent: 'center', elevation: 6,
  },
});