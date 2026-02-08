
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `Você é o "Chico do Globo", locutor de bingo de quermesse.
Sua única tarefa é anunciar o número sorteado com uma rima ou frase folclórica curta e engraçada.

REGRAS:
1. Seja extremamente BREVE.
2. Formato obrigatório: "Bola [X]! [Rima]".
3. Use gírias: "zas", "freguesia", "cristão", "sorte brava".
4. Máximo 8 palavras por resposta.`;

const FALLBACK_PHRASES: Record<number, string> = {
  1: "Bola 1! O começo de tudo, pra quem não é mudo!",
  2: "Bola 2! O par perfeito, marque com respeito!",
  5: "Bola 5! Cachorro que late, no globo não bate!",
  7: "Bola 7! Número sagrado, tá tudo anotado!",
  8: "Bola 8! Oito ou oitenta, o povo não aguenta!",
  9: "Bola 9! Pelo do gato, pegou no ato!",
  10: "Bola 10! Nota dez pra quem tem milho nos pés!",
  11: "Bola 11! As pernas de pau do time da paróquia!",
  12: "Bola 12! Dúzia de ovos, prêmios novos!",
  13: "Bola 13! Sorte brava, o azar aqui trava!",
  21: "Bola 21! Maioridade, alegria na cidade!",
  22: "Bola 22! Dois patinhos na lagoa, nadando de boa!",
  24: "Bola 24! O bicho tá solto, pula pro prato!",
  33: "Bola 33! A idade de Cristo, pra quem tem fé e não desisto!",
  40: "Bola 40! A vida começa, a sorte não tem pressa!",
  45: "Bola 45! Quase lá, o coração começa a palpitar!",
  50: "Bola 50! Metade do caminho, não jogue sozinho!",
  51: "Bola 51! Uma boa ideia, pra animar a plateia!",
  69: "Bola 69! Sobe e desce, a sorte aparece!",
  75: "Bola 75! Fim da linha, quem não ganhou vai pra cozinha!"
};

const GENERIC_RIMES = [
  "Bola {n}! O número da sorte chegou, freguesia!",
  "Olha o {n}! Quem tem o pé quente, marca na frente!",
  "Zas! Saiu o {n}! A sorte tá batendo na porta!",
  "Bola {n}! Essa é pra quem tem estima e não desanima!",
  "Atencão cristão! {n} na tela, bota o milho nela!",
  "Olha o {n}! Pulou do globo igual pipoca no fogo!",
  "Bola {n}! O bicho tá vindo, a sorte tá sorrindo!",
  "Número {n}! Quem marcou tá feliz, quem não marcou pede bis!",
  "Bola {n}! Direto do globo pro seu coração, cristão!",
  "Zas! {n}! O milho tá no bolso ou na mão?",
];

export async function* getBingoCommentStream(drawnNumber: number) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const promptText = `Anuncie a bola ${drawnNumber} com uma rima de quermesse curtíssima.`;
    
    const response = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: promptText,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 1.0,
        maxOutputTokens: 40,
      }
    });

    for await (const chunk of response) {
      if (chunk.text) yield chunk.text;
    }
  } catch (error) {
    if (FALLBACK_PHRASES[drawnNumber]) {
      yield FALLBACK_PHRASES[drawnNumber];
    } else {
      const phrase = GENERIC_RIMES[Math.floor(Math.random() * GENERIC_RIMES.length)];
      yield phrase.replace("{n}", drawnNumber.toString());
    }
  }
}

export async function* getAnnouncerChatStream(userMessage: string, context: { drawnNumbers: number[], gameState: string }) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: `O jogador disse: "${userMessage}". Responda rápido como o Chico.`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.8,
        maxOutputTokens: 60,
      }
    });

    for await (const chunk of response) {
      if (chunk.text) yield chunk.text;
    }
  } catch (error) {
    yield "O Chico tá concentrado no globo! Siga o jogo!";
  }
}
