import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, FlatList, TextInput, TouchableHighlight, Alert,Keyboard } from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { styles } from '../styles/global';
import { FontAwesome, AntDesign } from '@expo/vector-icons';
export default function MyTodos() {
    const [tasks, setTasks] = useState([])
    const [filter, setFilter] = useState("All")
    const filters = [{ name: 'All', color: '#6C757D' },
    { name: 'Completed', color: '#2ECC71' },
    { name: 'Active', color: '#3498DB' }]

    const [taskText, setTaskText] = useState("")
    const [index, setIndex] = useState(0)

    function saveTodo(taskName) {
        if (taskName != "") {
            Alert.alert("Success", "Your task is saved successfully!")
            const newTask = { id: index, name: taskName, currentState: 'Active' }
            setTasks((prev) => [...prev, newTask])
            setIndex(index + 1)
            setTaskText("")
        }
        else {
            Alert.alert("Error", "You need to enter your task to save!")
        }
    }

    function completeTask(task) {
        setTasks((prev) => {
            return prev.map(item =>
                item.id == task.id ? { ...item, currentState: item.currentState == "Active" ? "Completed" : "Active" } : item)
        })
    }
    const filteredTasks = tasks.filter((task) => {
        if (filter == "All") { return true; }
        return task.currentState == filter;
    })

    const deleteTask = (id) => {
        Alert.alert("Caution", "Your task will be deleted! Are you sure?", [
            { text: "Cancel", style: 'cancel' },
            {
                text: "Delete", onPress: () => {
                    setTasks((prev) => {
                        return prev.filter((item) => item.id != id)
                    })
                    Alert.alert("Success", "Your task has just deleted!")
                }, style: 'destructive'
            }
        ])
    }

    const swipeDelete = (id) => {
        return (
            <View style={styles.deleteArea}>
                <TouchableOpacity onPress={() => deleteTask(id)}>
                    <AntDesign name="delete" size={24} color="red" />
                </TouchableOpacity>
            </View>
        )
    }

    function renderTasks(task) {
        let isActive = false
        if (task) {
            if (task.currentState == "Active") {
                isActive = true;
            }
            return (
                <Swipeable renderRightActions={() => swipeDelete(task.id)}>
                    <View style={styles.taskCard}>
                        <Text>{task.name}</Text>
                        <View style={{ borderWidth: 1, borderColor: '#eee', marginVertical: 10 }}></View>
                        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                            <Text>Current State : </Text>
                            <Text style={{ padding: 5, color: 'white', borderRadius: 10, backgroundColor: isActive ? '#3498DB' : '#2ECC71' }}>{task.currentState}</Text>
                            {isActive ? (<TouchableOpacity onPress={() => completeTask(task)} style={{ marginLeft: 'auto', marginRight: 5 }}>
                                <FontAwesome name="check-circle" size={25} color="green" /></TouchableOpacity>) :
                                (<TouchableOpacity onPress={() => completeTask(task)} style={{ marginLeft: 'auto', marginRight: 5 }}>
                                    <AntDesign name="minus-circle" size={24} color="red" /></TouchableOpacity>)}
                        </View>
                    </View>
                </Swipeable>
            )
        }
    }

    return (
        <View style={{ flex: 1, width: '100%', alignItems: 'center' }}>
            <View style={styles.createTodoArea}>
                <Text>Create a Quick New ToDo</Text>
                <TextInput value={taskText} onSubmitEditing={()=> {Keyboard.dismiss()}} onChangeText={(text) => setTaskText(text)}
                    autoCapitalize='sentences' style={styles.textInput} placeholder='Enter a todo' maxLength={20} />
                <TouchableHighlight style={styles.createButton} activeOpacity={0.6}
                    underlayColor={'#385935'} onPress={() => saveTodo(taskText)}>
                    <Text style={{ color: 'white', fontWeight: '900' }}>Create</Text>
                </TouchableHighlight>
            </View>
            <View style={styles.todosArea}>
                <Text style={{ fontSize: 20 }}>My Todos</Text>
                <View style={{ borderWidth: 1, borderColor: '#eee', marginVertical: 10 }}></View>
                <View style={styles.filterArea}>
                    {filters.map((filter, ind) => {
                        return (
                            <TouchableOpacity onPress={() => setFilter(filter.name)}
                                style={[styles.filter, { backgroundColor: filter.color }]} key={ind}>
                                <Text style={{ color: 'white', fontWeight: '700', textAlign: 'center' }}>{filter.name}</Text></TouchableOpacity>
                        )
                    })}
                </View>
                <FlatList showsVerticalScrollIndicator={false} style={{ marginTop: 15 }} data={filteredTasks}
                    renderItem={({ item }) => renderTasks(item)} keyExtractor={item => item.id} />
            </View>
        </View>
    )
}