import { 
  View, 
  TextInput, 
  Pressable, 
  StyleSheet, 
  Text, 
  Alert, 
  useWindowDimensions 
} from 'react-native';
import React, { useState } from 'react';

const StartGameScreen = ({ onPickNumber }) => {
  const [enteredNumber, setEnteredNumber] = useState('');

  const { width, height } = useWindowDimensions();

  function numberInputHandler(enteredText) {
    setEnteredNumber(enteredText);
  }

  function resetInputHandler() {
    setEnteredNumber('');
  }

  function confirmInputHandler() {
    const chosenNumber = parseInt(enteredNumber);

    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert(
        'Invalid number!',
        'Number has to be between 1 and 99.',
        [{ text: 'Okay', style: 'destructive', onPress: resetInputHandler }]
      );
      return;
    }
    onPickNumber(chosenNumber);
  }

  // Responsive spacing
  const marginTopDistance = height < 412 ? 27 : 80; // Smaller margin for landscape
  const containerWidth = width > height ? '60%' : '90%'; // Narrower in landscape
  const containerPadding = width > height ? 15 : 20; // Slightly smaller padding in landscape

  return (
    <View>
      {/* Title */}
      <Text style={[styles.title, { marginTop: marginTopDistance }]}>
        Guess My Number
      </Text>

      {/* Purple Container */}
      <View 
        style={[
          styles.inputContainer, 
          { 
            width: containerWidth, 
            marginTop: 20,
            padding: containerPadding 
          }
        ]}
      >
        <Text style={styles.rootText}>Enter a Number</Text>

        <TextInput
          style={styles.numberInput}
          maxLength={2}
          keyboardType="number-pad"
          value={enteredNumber}
          onChangeText={numberInputHandler}
        />

        <View style={styles.buttonsContainer}>
          <Pressable
            android_ripple={{ color: '#644202' }}
            style={styles.resetButton}
            onPress={resetInputHandler}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </Pressable>

          <Pressable
            android_ripple={{ color: '#644202' }}
            style={styles.confirmButton}
            onPress={confirmInputHandler}
          >
            <Text style={styles.buttonText}>Confirm</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    textAlign: 'center',  
    fontSize: 28,         
    fontWeight: 'bold',   
    color: 'white',     
    letterSpacing: 1,
    borderWidth: 2,
    borderColor: 'white',
    alignSelf: 'center',
    paddingVertical: 5,
  },
  rootText: {
    fontSize: 24,
    color: '#ddb52f',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  inputContainer: {
    backgroundColor: '#4e0329',
    borderRadius: 8,
    elevation: 10,
    alignSelf: 'center', // Centers the container
  },
  numberInput: {
    height: 70,
    width: 50,
    borderBottomColor: '#ddb52f',
    borderBottomWidth: 2,
    color: '#ddb52f',
    fontSize: 27,
    fontWeight: 'bold',
    marginVertical: 8,
    alignSelf: 'center',
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    alignSelf: 'center',
    gap: 12,
  },
  resetButton: {
    backgroundColor: '#ff1088ff',
    paddingVertical: 12,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 4,
    flex: 1,
    alignItems: 'center',
  },
  confirmButton: {
    backgroundColor: '#ff0a84ff',
    paddingVertical: 12,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 4,
    flex: 1,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default StartGameScreen;
