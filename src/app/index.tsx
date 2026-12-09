import { useTheme } from '@/hooks/use-theme';
import { ImageBackground, StyleSheet, TouchableOpacity, View } from "react-native";

import { useAudioPlayer } from 'expo-audio';

export default function HomeScreen() {
  const theme = useTheme();

  const plSCowPT = useAudioPlayer(require('../../assets/sound/cow/say-vaca-pt.mp3'))
  const plSCowEN = useAudioPlayer(require('../../assets/sound/cow/say-cow-en.mp3'))
  const plCowSo = useAudioPlayer(require('../../assets/sound/cow/cow-sound.mp3'))  
  let btnCow = 0

  const plSGiraffePT = useAudioPlayer(require('../../assets/sound/giraffe/say-girafa-pt.mp3'))
  const plSGiraffeEn = useAudioPlayer(require('../../assets/sound/giraffe/say-giraffe-en.mp3'))
  const plGiraffeSo = useAudioPlayer(require('../../assets/sound/giraffe/giraffe-sound.mp3'))
  let btnGiraffe = 0

  const plSHenPT = useAudioPlayer(require('../../assets/sound/hen/say-galinha-pt.mp3'))
  const plSHenEN = useAudioPlayer(require('../../assets/sound/hen/say-hen-en.mp3'))
  const plSHenSo = useAudioPlayer(require('../../assets/sound/hen/hen-sound.mp3'))
  let btnHen = 0

  const plSDogPT = useAudioPlayer(require('../../assets/sound/dog/say-cachorro-pt.mp3'))
  const plSDogEN = useAudioPlayer(require('../../assets/sound/dog/say-dog-en.mp3'))
  const plSDogSo = useAudioPlayer(require('../../assets/sound/dog/dog-sound.mp3'))
  let btnDog = 0

  const plSHorsePT = useAudioPlayer(require('../../assets/sound/horse/say-cavalo-pt.mp3'))
  const plSHorseEN = useAudioPlayer(require('../../assets/sound/horse/say-horse-en.mp3'))
  const plSHorseSo = useAudioPlayer(require('../../assets/sound/horse/horse-sound.mp3'))
  let btnHorse = 0




   return (
    <View style={[styles.container, {backgroundColor: theme.background}]}>

      
        <TouchableOpacity
          onPress={() => {
            if (btnCow == 0 && plCowSo.playing == false){
              plSCowPT.seekTo(0);
              plSCowPT.play();
              btnCow++
            }else if (btnCow == 1 && plSCowPT.playing == false) {
              plSCowEN.seekTo(0)
              plSCowEN.play()
              btnCow++
            }else if (btnCow == 2 && plSCowEN.playing == false) {
              plCowSo.seekTo(0)
              plCowSo.play()
              btnCow = 0
            }
          }}>
          <ImageBackground source={require('../../assets/images/imgBtn/cow.png')} style={{ height: 150, width: 130 }} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            if (btnGiraffe == 0 && plGiraffeSo.playing == false){
              plSGiraffePT.seekTo(0);
              plSGiraffePT.play();
              btnGiraffe++
            }else if (btnGiraffe == 1 && plSGiraffePT.playing == false) {
              plSGiraffeEn.seekTo(0)
              plSGiraffeEn.play()
              btnGiraffe++
            }else if (btnGiraffe == 2 && plSCowEN.playing == false) {
              plGiraffeSo.seekTo(0)
              plGiraffeSo.play()
              btnGiraffe = 0
            }
          }}>
          <ImageBackground source={require('../../assets/images/imgBtn/giraffe.png')} style={{ height: 150, width: 100 }} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            if (btnHen == 0 && plSHenSo.playing == false){
              plSHenPT.seekTo(0);
              plSHenPT.play();
              btnHen++
            }else if (btnHen == 1 && plSHenPT.playing == false) {
              plSHenEN.seekTo(0)
              plSHenEN.play()
              btnHen++
            }else if (btnHen == 2 && plSHenSo.playing == false) {
              plSHenSo.seekTo(0)
              plSHenSo.play()
              btnHen = 0
            }
          }}>
          <ImageBackground source={require('../../assets/images/imgBtn/hen.png')} style={{ height: 150, width: 130 }} />
        </TouchableOpacity>

         <TouchableOpacity
          onPress={() => {
            if (btnDog == 0 && plSDogSo.playing == false){
              plSDogPT.seekTo(0);
              plSDogPT.play();
              btnDog++
            }else if (btnDog == 1 && plSDogPT.playing == false) {
              plSDogEN.seekTo(0)
              plSDogEN.play()
              btnDog++
            }else if (btnDog == 2 && plSDogEN.playing == false) {
              plSDogSo.seekTo(0)
              plSDogSo.play()
              btnDog = 0
            }
          }}>
          <ImageBackground source={require('../../assets/images/imgBtn/dog.png')} style={{ height: 150, width: 130 }} />
        </TouchableOpacity>


           <TouchableOpacity
          onPress={() => {
            if (btnHorse == 0 && plSHorseSo.playing == false){
              plSHorsePT.seekTo(0);
              plSHorsePT.play();
              btnHorse++
            }else if (btnHorse == 1 && plSHorsePT.playing == false) {
              plSHorseEN.seekTo(0)
              plSHorseEN.play()
              btnHorse++
            }else if (btnHorse == 2 && plSHorseEN.playing == false) {
              plSHorseSo.seekTo(0)
              plSHorseSo.play()
              btnHorse = 0
            }
          }}>
          <ImageBackground source={require('../../assets/images/imgBtn/horse.png')} style={{ height: 150, width: 130 }} />
        </TouchableOpacity>

      

    </View>
    );

}

const styles = StyleSheet.create({
  container: {
    flex: 10,
    flexDirection: 'row', 
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center', 
    padding: 40,
    gap: 40, 
  }
});