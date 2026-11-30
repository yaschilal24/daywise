import { useState } from "react";
import { Alert, Pressable, Text, TextInput } from "react-native";
import { Screen, styles } from "@/components/Screen";
import { saveReview } from "@/database/repository";

export default function ReviewScreen() {
  const [study,setStudy]=useState("partial");
  const [english,setEnglish]=useState("partial");
  const [learned,setLearned]=useState("");
  const [difficulty,setDifficulty]=useState("");
  const [tomorrow,setTomorrow]=useState("");
  async function save() {
    await saveReview({study_status:study,english_status:english,learned,difficulty,tomorrow});
    Alert.alert("Saved offline","Your daily review is stored on this phone.");
  }
  const choices=(label:string,value:string,set:(v:string)=>void)=> <Pressable style={[styles.button,{backgroundColor:"#27324A"}]} onPress={()=>set(value)}><Text style={styles.buttonText}>{label}{value===study||value===english?" ✓":""}</Text></Pressable>;
  return <Screen>
    <Text style={styles.title}>Daily review 🌙</Text>
    <Text style={styles.subtitle}>Be honest. Every day is a new chance.</Text>
    <Text style={styles.text}>Did you complete your study plan?</Text>
    {choices("Yes","yes",setStudy)}{choices("Partially","partial",setStudy)}{choices("No","no",setStudy)}
    <Text style={[styles.text,{marginTop:18}]}>Did you speak English 3 times?</Text>
    {choices("Yes","yes",setEnglish)}{choices("Partially","partial",setEnglish)}{choices("No","no",setEnglish)}
    <Text style={[styles.text,{marginTop:14}]}>What did you learn today?</Text>
    <TextInput value={learned} onChangeText={setLearned} multiline placeholder="Write your learning..." placeholderTextColor="#778199" style={styles.input}/>
    <Text style={styles.text}>What was difficult?</Text>
    <TextInput value={difficulty} onChangeText={setDifficulty} multiline placeholder="Write here..." placeholderTextColor="#778199" style={styles.input}/>
    <Text style={styles.text}>Plan for tomorrow</Text>
    <TextInput value={tomorrow} onChangeText={setTomorrow} multiline placeholder="One important goal..." placeholderTextColor="#778199" style={styles.input}/>
    <Pressable style={styles.button} onPress={save}><Text style={styles.buttonText}>Save today's review</Text></Pressable>
  </Screen>;
}
