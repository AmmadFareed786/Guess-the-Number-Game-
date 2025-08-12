import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';

const EndGameScreen = ({ onRestart }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Game End!</Text>

      <Pressable style={styles.button} onPress={onRestart}>
        <Text style={styles.buttonText}>Start New Game</Text>
      </Pressable>
    </View>
  );
};

export default EndGameScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 34,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
  },
  button: {
    position: 'absolute',
    bottom: 50,
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 50,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
});
