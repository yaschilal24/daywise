import { useCallback, useEffect, useState } from "react";
import { Alert, Text, TextInput, Pressable, View } from "react-native";
import { Screen, styles } from "@/components/Screen";
import { addTask, getTasks, removeTask, Task, toggleTask } from "@/database/repository";
import { useAppStore } from "@/store/appStore";

export default function StudyScreen() {
  const [title,setTitle] = useState("");
  const [tasks,setTasks] = useState<Task[]>([]);
  const refresh = useAppStore(s => s.refresh);
  const load = useCallback(() => getTasks().then(setTasks).catch(console.error), []);
  useEffect(() => { load(); }, [load]);

  async function create() {
    try { await addTask(title); setTitle(""); await load(); refresh(); }
    catch(e) { Alert.alert("Cannot add task", e instanceof Error ? e.message : "Try again."); }
  }
  async function done(task:Task) {
    await toggleTask(task.id,task.completed); await load(); refresh();
  }
  async function del(id:number) {
    await removeTask(id); await load(); refresh();
  }

  return <Screen>
    <Text style={styles.title}>Study planner</Text>
    <Text style={styles.subtitle}>Your tasks are saved on this phone.</Text>
    <View style={styles.card}>
      <Text style={styles.text}>Add a study task</Text>
      <TextInput value={title} onChangeText={setTitle} placeholder="Example: Learn FlatList" placeholderTextColor="#778199" style={styles.input}/>
      <Pressable style={styles.button} onPress={create}><Text style={styles.buttonText}>Save task</Text></Pressable>
    </View>
    {tasks.map(task => <View key={task.id} style={styles.card}>
      <Text style={styles.text}>{task.completed ? "✅ " : "⬜ "}{task.title}</Text>
      <Text style={styles.muted}>{task.subject} · {task.duration_minutes} min</Text>
      <View style={{flexDirection:"row",gap:10}}>
        <Pressable style={[styles.button,{flex:1}]} onPress={()=>done(task)}><Text style={styles.buttonText}>{task.completed ? "Undo" : "Complete"}</Text></Pressable>
        <Pressable style={[styles.button,{backgroundColor:"#374151",flex:1}]} onPress={()=>del(task.id)}><Text style={styles.buttonText}>Delete</Text></Pressable>
      </View>
    </View>)}
  </Screen>;
}
