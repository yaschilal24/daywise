import { useEffect, useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import * as Speech from "expo-speech";
import { Screen, styles } from "@/components/Screen";
import { completeSpeaking, getTodaySessions, getWords, Word } from "@/database/repository";
import { useAppStore } from "@/store/appStore";

const topics = ["Introduce yourself in English.","Explain what you learned today.","Describe your future goal."];
export default function EnglishScreen() {
  const [words,setWords] = useState<Word[]>([]);
  const [done,setDone] = useState<number[]>([]);
  const [seconds,setSeconds] = useState(60);
  const [active,setActive] = useState(false);
  const refresh = useAppStore(s=>s.refresh);
  useEffect(()=>{getWords().then(setWords);getTodaySessions().then(s=>setDone(s.filter(x=>x.completed).map(x=>x.session_number)));},[]);
  useEffect(()=>{
    if(!active)return;
    const t=setInterval(()=>setSeconds(s=>s>0?s-1:0),1000);
    return ()=>clearInterval(t);
  },[active]);
  const word=words[0];

  async function finish(session:number) {
    await completeSpeaking(session,topics[session-1],60-seconds);
    setDone(prev=>prev.includes(session)?prev:[...prev,session]);
    setActive(false);setSeconds(60);refresh();
    Alert.alert("Well done!","Your speaking practice is saved offline.");
  }
  return <Screen>
    <Text style={styles.title}>English practice</Text>
    <Text style={styles.subtitle}>Speak aloud at least 3 times today.</Text>
    {word && <View style={styles.card}>
      <Text style={styles.muted}>WORD OF THE DAY</Text>
      <Text style={[styles.title,{fontSize:30,marginTop:8}]}>{word.word}</Text>
      <Text style={styles.text}>{word.meaning}</Text>
      <Text style={styles.text}>Amharic: {word.amharic}</Text>
      <Text style={styles.muted}>Pronunciation: {word.pronunciation}</Text>
      <Text style={[styles.text,{marginTop:10}]}>{word.example}</Text>
      <Pressable style={styles.button} onPress={()=>Speech.speak(`${word.word}. ${word.meaning}. ${word.example}`,{language:"en-US",rate:0.85})}>
        <Text style={styles.buttonText}>🔊 Listen</Text>
      </Pressable>
    </View>}
    {topics.map((topic,i)=>{
      const n=i+1; const isDone=done.includes(n);
      return <View key={n} style={styles.card}>
        <Text style={styles.text}>Speaking {n} {isDone?"✓":""}</Text>
        <Text style={styles.muted}>{topic}</Text>
        {active && !isDone && <Text style={[styles.title,{fontSize:25,marginTop:8}]}>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</Text>}
        <Pressable style={styles.button} onPress={()=>isDone?null:(active?finish(n):(setSeconds(60),setActive(true)))}>
          <Text style={styles.buttonText}>{isDone?"Completed":active?"Finish session":"Start 1 minute"}</Text>
        </Pressable>
      </View>;
    })}
  </Screen>;
}
