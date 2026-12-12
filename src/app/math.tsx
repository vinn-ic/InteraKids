import * as Speech from "expo-speech";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MathScreen() {
  const speak = () => {
    var VoiSnl;
    if (snl === "-") VoiSnl = "menos";
    if (snl === "+") VoiSnl = "mais";
    const thingToSay = num1 + " " + VoiSnl + " " + num2 + " = a " + res;
    console.log(thingToSay);
    Speech.speak(thingToSay);
  };

  const [num1, setNum1] = useState("0");
  const [snl, setSnl] = useState(" ");
  const [num2, setNum2] = useState("0");
  const [res, setRes] = useState(0);

  const addNum1 = (number: number) => {
    setNum1(number);
  };
  const addSnl = (snlN: string) => {
    setSnl(snlN);
  };
  const addNum2 = (number2: number) => {
    setNum2(number2);
  };

  useEffect(() => {
    if (snl === "+") {
      setRes(Number(num1) + Number(num2));
    } else if (snl === "-") {
      setRes(Number(num1) - Number(num2));
    }
  });

  const tecNum1 = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
  ];

  const tecSnl = [["+", "-"]];

  const tecNum2 = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
  ];

  return (
    <>
      <View style={styles.areaVisorTexto}>
        <Text style={styles.visorTexto} numberOfLines={1} adjustsFontSizeToFit>
          {num1 === "" ? "0" : num1}
        </Text>

        <Text style={styles.visorTexto} numberOfLines={1} adjustsFontSizeToFit>
          {snl === "" ? " " : snl}
        </Text>

        <Text style={styles.visorTexto} numberOfLines={1} adjustsFontSizeToFit>
          {num2 === "" ? "0" : num2}
        </Text>

        <Text style={styles.visorTexto}>= {res}</Text>
      </View>

      <View style={styles.tecladoContainer}>
        {tecNum1.map((linha, indexLinha) => (
          <View key={indexLinha} style={styles.linha}>
            {linha.map((tecla) => {
              return (
                <TouchableOpacity
                  key={tecla}
                  style={[styles.botao]}
                  activeOpacity={0.7}
                  onPress={() => addNum1(tecla)}
                >
                  <Text style={[styles.textoBotao]}>{tecla}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <View style={styles.tecladoContainer}>
        {tecSnl.map((linha, indexLinha) => (
          <View key={indexLinha} style={styles.linha}>
            {linha.map((tecla) => {
              return (
                <TouchableOpacity
                  key={tecla}
                  style={[styles.botao]}
                  activeOpacity={0.7}
                  onPress={() => addSnl(tecla)}
                >
                  <Text style={[styles.textoBotao]}>{tecla}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <View style={styles.tecladoContainer}>
        {tecNum2.map((linha, indexLinha) => (
          <View key={indexLinha} style={styles.linha}>
            {linha.map((tecla) => {
              return (
                <TouchableOpacity
                  key={tecla}
                  style={[styles.botao]}
                  activeOpacity={0.7}
                  onPress={() => addNum2(tecla)}
                >
                  <Text style={[styles.textoBotao]}>{tecla}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      <View style={styles.linha}>
        <TouchableOpacity style={styles.botaoPlus} onPress={() => speak()}>
          <Text style={styles.textoBotao}>🔊</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "space-between",
    padding: 20,
  },
  visorContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2C2C",
  },
  visorTexto: {
    color: "#FFFFFF",
    fontSize: 64,
    fontWeight: "300",
  },
  areaVisorTexto: {
    flex: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  tecladoContainer: {
    paddingTop: 20,
    gap: 14,
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
  },
  botao: {
    flex: 1,
    aspectRatio: 1.2, // Deixa os botões proporcionais em qualquer tela
    backgroundColor: "#242424",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  botaoPlus: {
    backgroundColor: "#242424",
    borderRadius: 16,
    padding: 40,
    margin: 10,
    width: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  botaoAcao: {
    backgroundColor: "#332222",
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "500",
  },
  textoBotaoAcao: {
    color: "#FF6B6B",
    fontSize: 28,
  },
});
