import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Title = () => {
  return (
    <View>
      <Text style={styles.title}>Oponent's Guess</Text>
    </View>
  )
}

export default Title

const styles = StyleSheet.create({
    title:{
    marginTop: 20,
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign:'center',
    borderWidth: 2,
    borderColor: 'white',
    padding: 12,
    width: '90%',
    alignSelf: 'center',
  }
})