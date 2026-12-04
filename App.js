import React, { useState } from "react";
import { SafeAreaView, View, Text, ScrollView, Pressable, StyleSheet, StatusBar, I18nManager } from "react-native";

I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

const maqamat = ["البياتي", "الرست", "النهاوند", "الحجاز", "الصبا", "العجم", "الكرد"];
const tabs = [{id:"recite",label:"التلاوة"},{id:"quran",label:"المصحف"},{id:"maqam",label:"المقامات"},{id:"voice",label:"الصوت"}];

export default function App() {
  const [tab, setTab] = useState("recite");
  const [maqam, setMaqam] = useState("البياتي");
  const [speed, setSpeed] = useState("متوسط");
  const [tone, setTone] = useState("هادئ");
  const [pitch, setPitch] = useState("طبيعي");

  const heading = (s) => <Text style={styles.heading}>{s}</Text>;
  const panel = (children) => <View style={styles.panel}>{children}</View>;
  const choice = (items, selected, setter) => <View style={styles.choices}>{items.map(v => <Pressable key={v} onPress={() => setter(v)} style={[styles.choice, selected===v && styles.selected]}><Text style={[styles.choiceText,selected===v && styles.selectedText]}>{v}</Text></Pressable>)}</View>;

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" backgroundColor="#F6F4ED" />
    <View style={styles.header}>
      <View><Text style={styles.brand}>تَرْتِيل <Text style={styles.ai}>AI</Text></Text><Text style={styles.subtitle}>رفيقك في التلاوة والتدبّر</Text></View>
      <View style={styles.avatar}><Text style={styles.avatarText}>ت</Text></View>
    </View>
    <ScrollView contentContainerStyle={styles.content}>
      {tab==="recite" && <>
        <View style={styles.hero}><Text style={styles.eyebrow}>مساحة التلاوة</Text><Text style={styles.heroTitle}>اقرأ بخشوع،{"\n"}واختر نغمتك</Text><Text style={styles.heroText}>واجهة أولية لمساعد تلاوة يقدّم أحكام التجويد على الأداء اللحني.</Text><Pressable style={styles.primary} onPress={()=>setTab("quran")}><Text style={styles.primaryText}>اختيار سورة</Text></Pressable></View>
        {heading("إعداد التلاوة")}
        {panel(<><Text style={styles.label}>المقام المختار</Text><Text style={styles.value}>{maqam}</Text><Pressable onPress={()=>setTab("maqam")}><Text style={styles.link}>تغيير المقام ←</Text></Pressable><View style={styles.line}/><Text style={styles.label}>قاعدة الأداء</Text><Text style={styles.body}>سلامة الحروف وأحكام التجويد مقدّمة على الزخرفة اللحنية.</Text></>)}
        {heading("حالة التطوير")}
        <View style={styles.notice}><Text style={styles.noticeText}>هذه نسخة واجهة تجريبية فقط؛ لم يُربط بعد نص قرآني موثّق أو توليد صوت أو مدقّق فعلي للتجويد.</Text></View>
      </>}
      {tab==="quran" && <>{heading("المصحف الشريف")}{panel(<><Text style={styles.value}>مكتبة السور</Text><Text style={styles.body}>سيتم ربط التطبيق بمصدر موثوق للنص العثماني مضبوطاً بالتشكيل قبل تفعيل القراءة الصوتية.</Text>{["الفاتحة","البقرة","آل عمران","يس","الرحمن","الملك"].map((s,i)=><View key={s} style={styles.listRow}><Text style={styles.body}>{s}</Text><Text style={styles.muted}>{String(i+1).padStart(3,"0")}</Text></View>)}</>)}</>}
      {tab==="maqam" && <>{heading("المقامات الصوتية")}<Text style={styles.body}>اختر الطابع اللحني. المقامات أساليب أداء وليست بديلاً عن أحكام التجويد.</Text>{panel(<>{maqamat.map(m=><Pressable key={m} onPress={()=>setMaqam(m)} style={styles.listRow}><Text style={styles.body}>{m}</Text><Text style={styles.muted}>{maqam===m?"✓":"اختيار"}</Text></Pressable>)}</>)}</>}
      {tab==="voice" && <>{heading("خصائص الصوت")}{panel(<><Text style={styles.label}>سرعة الأداء</Text>{choice(["بطيء","متوسط","سريع"],speed,setSpeed)}<View style={styles.line}/><Text style={styles.label}>طابع الإلقاء</Text>{choice(["هادئ","خاشع","واضح"],tone,setTone)}<View style={styles.line}/><Text style={styles.label}>طبقة الصوت</Text>{choice(["منخفض","طبيعي","مرتفع"],pitch,setPitch)}</>)}<View style={styles.notice}><Text style={styles.noticeText}>هذه الخيارات تحفظ اختيارات الواجهة فقط حالياً، ولا تغيّر صوتاً مولّداً بعد.</Text></View></>}
    </ScrollView>
    <View style={styles.nav}>{tabs.map(t=><Pressable key={t.id} onPress={()=>setTab(t.id)} style={styles.navItem}><Text style={[styles.navText,tab===t.id&&styles.navActive]}>{t.label}</Text><View style={[styles.dot,tab===t.id&&styles.dotActive]}/></Pressable>)}</View>
  </SafeAreaView>;
}

const styles=StyleSheet.create({
 safe:{flex:1,backgroundColor:"#F6F4ED"},header:{paddingHorizontal:22,paddingTop:12,paddingBottom:15,flexDirection:"row-reverse",justifyContent:"space-between",alignItems:"center"},brand:{fontSize:27,fontWeight:"800",color:"#173D35"},ai:{color:"#B58A48",fontSize:19},subtitle:{fontSize:12,color:"#7B8179",marginTop:3},avatar:{width:42,height:42,borderRadius:21,backgroundColor:"#E6E0D1",alignItems:"center",justifyContent:"center"},avatarText:{fontSize:20,color:"#173D35",fontWeight:"700"},content:{padding:20,paddingBottom:30},hero:{backgroundColor:"#173D35",borderRadius:23,padding:23,marginBottom:25},eyebrow:{color:"#D8C49B",fontSize:13},heroTitle:{color:"#FFFDF7",fontSize:31,fontWeight:"800",lineHeight:43,marginTop:12,textAlign:"right"},heroText:{color:"#D8E1D9",fontSize:14,lineHeight:23,marginTop:9,textAlign:"right"},primary:{backgroundColor:"#D5B77B",padding:13,borderRadius:13,alignSelf:"flex-start",marginTop:19},primaryText:{color:"#173D35",fontWeight:"800"},heading:{fontSize:20,fontWeight:"800",color:"#203D35",textAlign:"right",marginBottom:13,marginTop:8},panel:{backgroundColor:"#FFFEFA",borderRadius:18,padding:18,marginBottom:22,borderWidth:1,borderColor:"#EAE6DC"},label:{color:"#85877E",fontSize:13,textAlign:"right"},value:{fontSize:22,fontWeight:"800",color:"#24483D",textAlign:"right",marginTop:7},link:{color:"#A27A3E",fontWeight:"700",textAlign:"right",marginTop:10},line:{height:1,backgroundColor:"#EEEAE1",marginVertical:15},body:{fontSize:14,color:"#515B54",lineHeight:24,textAlign:"right"},notice:{backgroundColor:"#F0EBDD",padding:15,borderRadius:14,marginTop:5},noticeText:{color:"#66583E",fontSize:13,lineHeight:22,textAlign:"right"},listRow:{paddingVertical:14,borderBottomWidth:1,borderBottomColor:"#F0EDE5",flexDirection:"row-reverse",justifyContent:"space-between",alignItems:"center"},muted:{color:"#A18A60",fontSize:13},choices:{flexDirection:"row-reverse",justifyContent:"space-between",marginTop:10},choice:{paddingVertical:9,paddingHorizontal:13,borderRadius:11,backgroundColor:"#F3F1EA"},selected:{backgroundColor:"#24483D"},choiceText:{color:"#59635B",fontSize:12},selectedText:{color:"#FFFFFF",fontWeight:"700"},nav:{flexDirection:"row-reverse",backgroundColor:"#FFFEFA",borderTopWidth:1,borderTopColor:"#EAE6DC",paddingVertical:12,paddingBottom:17,justifyContent:"space-around"},navItem:{alignItems:"center",gap:5,minWidth:65},navText:{fontSize:12,color:"#85877E"},navActive:{color:"#173D35",fontWeight:"800"},dot:{width:4,height:4,borderRadius:2,backgroundColor:"transparent"},dotActive:{backgroundColor:"#B58A48"}
});