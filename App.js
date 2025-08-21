import { useState } from "react";
import { View, FlatList, StyleSheet, Button } from "react-native";
import { StatusBar } from "expo-status-bar";

import GoalInput from "./components/GoalInput";
import GoalItem from "./components/GoalItem";

export default function App() {
  const [modelIsVisible, setModelIsVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);

  function startAddGoalHandler() {
    setModelIsVisible(true);
  }

  function endAddGoalHandler() {
    setModelIsVisible(false);
  }

  function addGoalHandler(enteredGoalText) {
    setCourseGoals((currentcourseGoals) => [
      ...currentcourseGoals,
      { text: enteredGoalText, id: Math.random().toString() },
    ]);
    endAddGoalHandler();
  }

  function deleteGoalHandler(id) {
    setCourseGoals((currentCourseGoals) => {
      return currentCourseGoals.filter((goal) => goal.id != id);
    });
  }

  return (
    <>
      <StatusBar style="light" />
      <View style={styles.appContainer}>
        <Button
          title="Add new Goal"
          color="5e0acc"
          onPress={startAddGoalHandler}
        />
        {/* {modelIsVisible && <GoalInput onAddGoal={addGoalHandler} />} */}
        <GoalInput
          visible={modelIsVisible}
          onAddGoal={addGoalHandler}
          onCancel={endAddGoalHandler}
        />
        <View style={styles.goalsContainer}>
          {/* <ScrollView alwaysBounceVertical={false}> */}
          {/*   {courseGoals.map((goal, index) => ( */}
          {/*     <View style={styles.goalItem} key={index}> */}
          {/*       <Text style={styles.goalText}>{goal}</Text> */}
          {/*     </View> */}
          {/*   ))} */}
          {/* </ScrollView> */}

          <FlatList // FlatList automatically looks for key property from the provided data. if the key name is something differ from the name  'key', then we could use KeyExtractor callback.
            alwaysBounceVertical={false}
            data={courseGoals}
            keyExtractor={(item, index) => item.id}
            renderItem={(itemData) => (
              <GoalItem
                id={itemData.item.id}
                text={itemData.item.text}
                onDeleteItem={deleteGoalHandler}
              />
            )}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    // backgroundColor: "#1e085a",
  },
  goalsContainer: {
    flex: 5,
  },
});

// NOTE: style inheritence and no cascading won't work on react-native application.
// scroll view render all the items inside the list, even if the item is
// not in the view port, so it might causes performance issue, so we can use Flatlist
// Scroll View need to be wrapped by view in order to perfectly fit on screen.
// As style inheritence won't work on react native, if we set text style on view, it won't be inherited to chid text element
// Adding background color to app.json only reflect on the main screen's background color, on all scren BG color.
