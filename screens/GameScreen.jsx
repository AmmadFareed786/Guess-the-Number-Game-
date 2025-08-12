import { View, Text, StyleSheet, Pressable, Alert, useWindowDimensions } from 'react-native';
import React, { useState, useEffect } from 'react';
import Title from '../components/Title';
import NumberContainer from '../components/NumberContainer';
import Entypo from '@expo/vector-icons/Entypo';
import { Dimensions } from 'react-native';

const GameScreen = ({ userNumber, onGameOver }) => {
  const { width, height } = useWindowDimensions();

  function generateRandomBetween(min, max, exclude) {
    const rndNum = Math.floor(Math.random() * (max - min)) + min;
    if (rndNum === exclude) {
      return generateRandomBetween(min, max, exclude);
    } else {
      return rndNum;
    }
  }

  let minBoundary = 1;
  let maxBoundary = 100;

  const initialGuess = generateRandomBetween(minBoundary, maxBoundary, userNumber);
  const [currentGuess, setCurrentGuess] = useState(initialGuess);

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver();
    }
  }, [currentGuess, userNumber, onGameOver]);

  function nextGuessHandler(direction) {
    if (
      (direction === 'lower' && currentGuess < userNumber) ||
      (direction === 'higher' && currentGuess > userNumber)
    ) {
      Alert.alert("Don't lie!", 'You know that this is wrong...', [
        { text: 'Sorry!', style: 'cancel' },
      ]);
      return;
    }

    if (direction === 'lower') {
      maxBoundary = currentGuess;
    } else {
      minBoundary = currentGuess + 1;
    }
    const newRndNumber = generateRandomBetween(minBoundary, maxBoundary, currentGuess);
    setCurrentGuess(newRndNumber);
  }

  const deviceWidth = width;
  const isLandscape = width > height;

  let content = (
    <>
      <Title>Opponent's Guess</Title>
      <NumberContainer>{currentGuess}</NumberContainer>
      <View>
        <Text style={styles.lowerHigherText}>Lower or Higher</Text>
        <View style={styles.buttons}>
          <Pressable onPress={nextGuessHandler.bind(this, 'lower')} style={styles.button}>
            <Entypo name="minus" size={24} color="white" />
          </Pressable>
          <Pressable onPress={nextGuessHandler.bind(this, 'higher')} style={styles.button}>
            <Entypo name="plus" size={24} color="white" />
          </Pressable>
        </View>
      </View>
    </>
  );

  if (isLandscape) {
    // Side-by-side layout for landscape
    content = (
      <>
        <Title>Opponent's Guess</Title>
        <View style={styles.landscapeContainer}>
          <Pressable onPress={nextGuessHandler.bind(this, 'lower')} style={styles.button}>
            <Entypo name="minus" size={24} color="white" />
          </Pressable>
          <NumberContainer>{currentGuess}</NumberContainer>
          <Pressable onPress={nextGuessHandler.bind(this, 'higher')} style={styles.button}>
            <Entypo name="plus" size={24} color="white" />
          </Pressable>
        </View>
      </>
    );
  }

  return <View style={styles.screen}>{content}</View>;
};

export default GameScreen;

const deviceWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: deviceWidth < 380 ? 12 : 24,
    margin: deviceWidth < 380 ? 12 : 24,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
    gap: 10,
    alignItems: 'center',
  },
  button: {
    padding: 12,
    backgroundColor: '#ddb52f',
    borderRadius: 8,
    marginHorizontal: 10,
    width: '30%',
    alignItems: 'center',
  },
  lowerHigherText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  landscapeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
    flex: 1,
  },
});
