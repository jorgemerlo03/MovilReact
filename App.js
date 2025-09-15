// App.js
import React from "react";
import { SafeAreaView, ScrollView, View, Text, Image, StyleSheet, StatusBar } from "react-native";

const COLORS = { bg:"#0f172a", card:"#0b1220", text:"#e5e7eb", muted:"#9aa3b2", brand:"#7c3aed", brand2:"#22d3ee" };

export default function App(){
  return (
    <SafeAreaView style={{ flex:1, backgroundColor:COLORS.bg }}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Encabezado */}
        <View style={styles.header}>
          <View style={styles.avatar}/>
          <Text style={styles.title}>Jorge Luis Merlo Sauceda</Text>
          <Text style={styles.sub}>Ingeniero en Sistemas · QA · Web</Text>
          <View style={styles.badge}><View style={styles.dot}/><Text style={styles.badgeText}>UNITEC · Certificado</Text></View>
        </View>

        {/* Perfil (misma info que la web) */}
        <Card>
          <Text style={styles.h2}>Perfil Estudiantil</Text>
          <Text style={styles.line}><Text style={styles.bold}>Código de estudiante: </Text>HS62789</Text>
          <Text style={styles.line}><Text style={styles.bold}>Carrera: </Text>Certificado en Desarrollo y Diseño Web</Text>
          <Text style={styles.line}><Text style={styles.bold}>Hobbies / intereses: </Text>Diseño UI, crear sitios web, videojuegos, correr, series y QA.</Text>
          {/* Al menos 2 imágenes */}
          <View style={styles.row}>
            <Image style={styles.img100} source={{ uri:"https://www.pueblosmagicos.es/wp-content/uploads/2024/02/app-pm-1.png" }}/>
            <Image style={styles.img100} source={{ uri:"https://i.blogs.es/df247b/komoot/650_1200.jpg" }}/>
          </View>
        </Card>

        {/* Experiencia */}
        <Card>
          <Text style={styles.h2}>Experiencia y comentarios</Text>
          <Bullet>Fundamentos de HTML, CSS, responsive y buenas prácticas.</Bullet>
          <Bullet>Maquetado con “glass cards”.</Bullet>
          <Bullet>UX/UI (jerarquía, contraste, accesibilidad básica).</Bullet>
          <Bullet>Git y publicación (GitHub Pages / Wix).</Bullet>
          <Bullet>Trabajo iterativo con feedback orientado a portafolio.</Bullet>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Card({ children }){ return <View style={styles.card}>{children}</View>; }
function Bullet({ children }){ return (<View style={styles.bulletRow}><View style={styles.bulletDot}/><Text style={styles.text}>{children}</Text></View>); }

const styles = StyleSheet.create({
  /* 1) CONTENEDOR */
  container:{ padding:24, alignItems:"center", gap:16 },
  /* 2) TARJETA */
  card:{ width:"100%", backgroundColor:COLORS.card, borderRadius:18, borderWidth:1, borderColor:"rgba(255,255,255,.08)", padding:16, gap:8 },
  /* 3) TEXTO */
  text:{ color:COLORS.text, opacity:.9, flex:1 },
  h2:{ color:COLORS.text, fontWeight:"800", fontSize:18, marginBottom:4 },
  line:{ color:COLORS.text, opacity:.9 },
  bold:{ fontWeight:"700", color:COLORS.text },

  header:{ alignItems:"center", gap:8, marginBottom:8 },
  avatar:{ width:64, height:64, borderRadius:16, backgroundColor:COLORS.brand, elevation:6 },
  title:{ color:COLORS.text, fontSize:24, fontWeight:"800" },
  sub:{ color:COLORS.muted, fontSize:14 },
  badge:{ marginTop:6, paddingHorizontal:10, paddingVertical:6, borderRadius:999, borderWidth:1, borderColor:"rgba(255,255,255,.15)", flexDirection:"row", alignItems:"center", gap:6 },
  dot:{ width:8, height:8, borderRadius:999, backgroundColor:COLORS.brand2 },
  badgeText:{ color:COLORS.muted, fontSize:12 },

  /* Alineación: experimenta justifyContent/alignItems aquí */
  row:{ marginTop:8, flexDirection:"row", justifyContent:"space-evenly", alignItems:"center", gap:12 },

  /* 4) IMÁGENES */
  img100:{ width:100, height:100, borderRadius:12, borderWidth:1, borderColor:"rgba(255,255,255,.08)" },

  bulletRow:{ flexDirection:"row", alignItems:"center", gap:8 },
  bulletDot:{ width:7, height:7, borderRadius:999, backgroundColor:COLORS.brand2, marginTop:3 },
});

