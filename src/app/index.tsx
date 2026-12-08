import { useTheme } from '@/hooks/use-theme';
import { ImageBackground, StyleSheet, TouchableOpacity, View } from "react-native";

import { useAudioPlayer } from 'expo-audio';

const audioCow = require('../../assets/sound/vaca.mp3')
const imgCow = require('../../assets/images/imgBtn/cow-cartoon.png')

export default function HomeScreen() {
  const theme = useTheme();
  const player = useAudioPlayer(audioCow)
   return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <TouchableOpacity
          onPress={() => {
            player.seekTo(0);
            player.play();
          }}>
          <ImageBackground source={imgCow} style={{ height: 100, width: 100 }} />
        </TouchableOpacity>
      </View>
    );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});