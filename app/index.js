import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function Page() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>UTM Library Seat System</Text>
      <Text style={styles.subtitle}>Student Portal</Text>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => alert('Login Logic Coming Soon!')}
      >
        <Text style={styles.buttonText}>Login with UTM ID</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#800000',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#800000',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});