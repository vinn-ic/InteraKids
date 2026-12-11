# InteraKids

InteraKids é um aplicativo infantil feito para crianças em fase de alfabetização.
Ele associa imagens de animais a áudios em português, inglês e ao som do próprio animal.
A ideia é aprender brincando, com toques na tela e estímulos sonoros.

## Sobre o projeto

O InteraKids explora a associação entre **imagem, palavra e som**: a criança toca na figura de um animal e ouve, em sequência, o nome dele em português, o nome em inglês e o som que o animal faz. A navegação fica em abas na parte inferior da tela, com um visual simples e ícones grandes, adequado para crianças que ainda estão aprendendo a ler.

## Tecnologias

- [Expo](https://expo.dev) SDK 58 + [Expo Router](https://docs.expo.dev/router/introduction)
- [React Native](https://reactnative.dev) 0.88 + React 19
- [TypeScript](https://www.typescriptlang.org)
- [expo-audio](https://docs.expo.dev/versions/latest/sdk/audio/) para a reprodução dos áudios
- [expo-image](https://docs.expo.dev/versions/latest/sdk/image/) para as imagens
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) para animações

## Estrutura do projeto

```text
.
├── assets/
│   ├── images/
│   │   ├── imgBtn/      # Imagens dos animais usadas nos botões
│   │   └── tabIcons/    # Ícones das abas
│   └── sound/           # Áudios por animal (português, inglês e som do animal)
├── scripts/
├── src/
│   ├── app/             # Rotas do Expo Router
│   │   ├── _layout.tsx  # Layout raiz (tema + abas)
│   │   ├── index.tsx    # Tela "Animais"
│   │   └── math.tsx     # Tela "Matemática"
│   ├── components/      # Componentes reutilizáveis
│   ├── constants/       # Cores, fontes e espaçamentos
│   └── hooks/           # Hooks (tema, color scheme)
├── app.json             # Configuração do Expo
└── package.json
```

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) e um dos ambientes abaixo (Expo Go, emulador Android/iOS ou navegador).

```bash
# Instalar as dependências (o projeto usa pnpm)
pnpm install

# Iniciar o servidor de desenvolvimento
pnpm start
```

Com o servidor rodando, use o terminal para abrir o app:

- `a` — Android (emulador ou dispositivo)
- `i` — iOS (simulador, apenas no macOS)
- `w` — navegador

Também é possível abrir direto em uma plataforma:

```bash
pnpm android   # npx expo run:android
pnpm ios       # npx expo run:ios
pnpm web       # npx expo start --web
```

> O `expo-audio` já vem incluído no Expo Go, então não é necessário criar um development build para testar o app.

## Scripts

| Comando            | Descrição                                      |
| ------------------ | ---------------------------------------------- |
| `pnpm start`       | Inicia o servidor de desenvolvimento do Expo   |
| `pnpm android`     | Compila e executa no Android                   |
| `pnpm ios`         | Compila e executa no iOS                       |
| `pnpm web`         | Inicia a versão web                            |
| `pnpm lint`        | Executa o ESLint (`expo lint`)                 |
| `pnpm reset-project` | Move o código de exemplo para `app-example`   |
