import { Text, View, StyleSheet } from 'react-native';

const stylesheet = StyleSheet.create({
  container: {
    padding: 50,
    width: '80%',
    height: 300,
    flexDirection: "row",
    justifyContent: "space-around", // organize content along main access
    // alignItems: 'center' // bydefault it will be set to stretch - which wil occupy full hight of parent
    alignItems: 'stretch' // bydefault it will be set to stretch - which wil occupy full hight of parent
    // borderWidth: 2,
    // borderColor: 'black',
    // backgroundColor: 'yellow'
  }
})

export default function App() {
  return (
    <View style={stylesheet.container}>
      <View
        style={{
          backgroundColor: 'red',
          // width: 100,
          // height: 100,
          flex: 1, // access full size of along the main access
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text>1</Text>
      </View>
      <View
        style={{
          backgroundColor: 'blue',
          flex: 2,
          // width: 100,
          // height: 100,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text>2</Text>
      </View>
      <View
        style={{
          backgroundColor: 'green',
          // width: 100,
          // height: 100,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Text>3</Text>
      </View>
    </View>
  );
}

