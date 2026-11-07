import r01 from "@/assets/rodada-01.jpg";
import r02 from "@/assets/rodada-02.jpg";
import r03 from "@/assets/rodada-03.jpg";
import r04 from "@/assets/rodada-04.jpg";
import r05 from "@/assets/rodada-05.jpg";
import r06 from "@/assets/rodada-06.jpg";
import r07 from "@/assets/rodada-07.jpg";
import r08 from "@/assets/rodada-08.jpg";
import r09 from "@/assets/rodada-09.jpg";
import r10 from "@/assets/rodada-10.jpg";
import r11 from "@/assets/rodada-11.jpg";
import r12 from "@/assets/rodada-12.jpg";
import r13 from "@/assets/rodada-13.jpg";
import r14 from "@/assets/rodada-14.jpg";
import r15 from "@/assets/rodada-15.jpg";
import r16 from "@/assets/rodada-16.jpg";
import r17 from "@/assets/rodada-17.jpg";
import r18 from "@/assets/rodada-18.jpg";
import r19 from "@/assets/rodada-19.jpg";
import r20 from "@/assets/rodada-20.jpg";

export type Cena = { imagem: string; texto: string };

export const historia: Cena[] = [
  // Etapa 1 — A estrada
  { imagem: r01, texto: "A lua derrama prata sobre a estrada partida. Ao longe, as janelas do castelo ardem com uma luz que não deveria existir. A carta da etapa pulsa no bolso do grupo… o que vocês farão?" },
  { imagem: r02, texto: "A névoa da floresta engole os passos de vocês. Entre os troncos retorcidos, vultos pálidos deslizam sem tocar o chão — e um deles aponta para o castelo." },
  { imagem: r03, texto: "A ponte desabou há muito tempo. Abaixo, o rio negro corre sem som, e os corvos circulam como se esperassem algo. Atravessar exigirá mais do que coragem." },
  { imagem: r04, texto: "Pendurada numa árvore morta, uma lanterna antiga ainda queima. As runas gravadas no metal brilham quando alguém se aproxima — ela reconhece o grupo." },
  { imagem: r05, texto: "Os portões do castelo estão entreabertos, enferrujados, vivos de espinhos. Do outro lado, uma luz dourada pulsa como um coração. Não há mais como voltar." },
  // Etapa 2 — O castelo
  { imagem: r06, texto: "No pátio em ruínas, uma fonte seca sustenta uma estátua sem cabeça. As rosas mortas estalam sob os pés de vocês, e algo observa das arcadas." },
  { imagem: r07, texto: "O salão dos espelhos devolve dezenas de reflexos quebrados — mas nem todos se movem quando vocês se movem. Um deles sorri." },
  { imagem: r08, texto: "Na biblioteca, o pó dança nos fachos de luar. Um livro antigo se abre sozinho sobre o atril, e suas páginas sussurram nomes que vocês conhecem." },
  { imagem: r09, texto: "A escada em espiral sobe sem fim, vela após vela. A cada degrau, o ar fica mais frio, e a janela estreita mostra a lua cada vez maior." },
  { imagem: r10, texto: "No topo da torre, uma máquina de bronze e cristal pulsa com uma luz esverdeada. Alguém a ligou recentemente. Alguém sabia que vocês viriam." },
  // Etapa 3 — Os salões
  { imagem: r11, texto: "O corredor dos retratos se estende na penumbra. Os olhos pintados acompanham cada passo do grupo, e um dos quadros está vazio — a moldura ainda quente." },
  { imagem: r12, texto: "Na capela profanada, o vitral de um anjo choramingante filtra o luar. Os bancos derrubados apontam para o altar, onde algo foi arrancado à força." },
  { imagem: r13, texto: "O jardim de estátuas dorme sob a geada. Cavaleiros e damas de pedra parecem congelados no meio de um grito — e uma das estátuas virou o rosto." },
  { imagem: r14, texto: "Na cripta, a névoa verde rasteja entre os sarcófagos. Um túmulo rachado vaza uma luz dourada, e a inscrição traz o nome de alguém do grupo." },
  { imagem: r15, texto: "A sala do trono está vazia há séculos. Sob um facho de luar, uma coroa abandonada brilha no chão — e o trono partido range como se alguém tivesse acabado de se levantar." },
  // Etapa 4 — O fim
  { imagem: r16, texto: "Um círculo de velas e símbolos arcanos ocupa o chão da torre. Sombras encapuzadas se reúnem em silêncio, e uma carta de tarot flutua no centro, queimando sem se consumir." },
  { imagem: r17, texto: "O sol escurece. Um eclipse impossível coroa o castelo com fogo dourado, e o mundo inteiro prende a respiração. A profecia da carta começa a se cumprir." },
  { imagem: r18, texto: "A sombra finalmente se levanta: um espectro colossal de olhos dourados, tecido de toda a escuridão do castelo. É agora ou nunca." },
  { imagem: r19, texto: "No coração do castelo, um cristal gigante pulsa suspenso por correntes, rachado e sangrando luz. Quebrá-lo libertará o vale — mas a que custo?" },
  { imagem: r20, texto: "O amanhecer dissolve as sombras. A estrada de volta é longa, mas o grupo caminha inteiro sob o primeiro sol em cem anos. A história de vocês será contada." },
];

export const cenaDaRodada = (rodada: number): Cena =>
  historia[Math.min(historia.length, Math.max(1, rodada)) - 1]!;
