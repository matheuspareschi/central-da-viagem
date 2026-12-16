import { mapSearchUrl } from "../../lib/maps";
import { shopRegions } from "../shopping";
import type { DayData, DayPeriod, StopCard } from "../../types";

const FREE_LUNCH_ALERT = "**Almoço livre**: cada um come quando quiser, com os snacks do carro ou algo rápido no local.";
const UNDEFINED_TIME = "A definir";
const VILLAGE_ADDRESS = shopRegions["winter-garden-village"].address;

const ihopCard: StopCard = {
  id: "ihop-6005-international-dr",
  link: mapSearchUrl("IHOP", "6005 International Dr, Orlando, FL 32819"),
  name: "IHOP",
  icon: "burger",
  time: "08:30",
  sections: [
    {
      color: "navy",
      icon: "parking",
      title: "Endereço",
      paragraphs: ["6005 International Dr, Orlando, FL 32819 (esquina com a Universal Blvd)."],
    },
    {
      color: "citrus",
      icon: "burger",
      title: "Sobre",
      paragraphs: [
        "Rede de panquecas e café da manhã americano. Avaliações de viajantes falam em comida servida rápido e cerca de **US$ 20 por pessoa** no brunch. A unidade abre 24 horas.",
      ],
    },
    {
      color: "gold",
      icon: "lightbulb",
      title: "Dica",
      paragraphs: [
        "**Chegue cedo**: com cerca de 10 pessoas, a espera por mesa pode ser longa.",
        "Panquecas e **French toast** são o forte da casa.",
      ],
    },
    {
      color: "palm",
      icon: "leaf",
      title: "Desconto",
      paragraphs: ["O IHOP tem cardápio sênior para **maiores de 55 anos**, com preços menores. Vale perguntar na mesa."],
    },
    {
      color: "attn",
      icon: "alert",
      title: "Atenção",
      paragraphs: [
        "Horário desta unidade não conferido na página oficial: **confirmar no Google Maps**.",
      ],
    },
  ],
};

const villageCard = (time: string): StopCard => ({
  id: "village",
  address: VILLAGE_ADDRESS,
  name: "Winter Garden: Compras",
  icon: "bag",
  time,
  shopRegionId: "winter-garden-village",
  sections: [
    {
      color: "navy",
      icon: "parking",
      title: "Estacionamento",
      paragraphs: [
        "Estacionamento próprio do lifestyle center, **gratuito** e amplo.",
      ],
    },
    {
      color: "citrus",
      icon: "bag",
      title: "Lojas âncora",
      paragraphs: [
        "Target, Lowe's, Bealls, Best Buy, HomeGoods, Marshalls, Ross, Burlington, Old Navy, Ulta, Bath & Body Works, PetSmart, Party City, Jo-Ann, World Market, Victoria's Secret. **Mais de 80 lojas** num só estacionamento.",
      ],
    },
    {
      color: "gold",
      icon: "lightbulb",
      title: "Sugestão",
      paragraphs: [
        "**Priorizem as âncoras relevantes** para vocês antes que o movimento de sábado aumente.",
      ],
    },
  ],
});

const walkCard = (time: string): StopCard => ({
  id: "winter-garden-passeio",
  address: "Plant St, Winter Garden, FL 34787",
  name: "Winter Garden: Passeio",
  icon: "tree",
  time,
  sections: [
    {
      color: "palm",
      icon: "sparkle",
      title: "Curiosidades",
      list: [
        "**Antiga capital da laranja**: no século XX, a cidade era um importante polo de cultivo e transporte de frutas cítricas. A história da região é preservada até hoje nos trilhos e museus locais.",
        "**Trilho virou parque**: a antiga linha férrea que cortava o centro foi transformada na West Orange Trail, uma ciclovia arborizada de mais de 35 km que passa bem no meio das lojas e restaurantes.",
        "**Cinema histórico**: o Garden Theatre, inaugurado em 1935, foi um dos primeiros cinemas da Flórida a ter ar-condicionado. Hoje funciona como teatro e centro cultural restaurado.",
        "**Clima de cidade pequena**: fica a cerca de 25 a 30 minutos dos parques da Disney, mas preserva uma atmosfera autêntica de interior americano, sem parecer um ponto turístico artificial.",
      ],
    },
    {
      color: "gold",
      icon: "lightbulb",
      title: "Dicas de passeio",
      list: [
        "**Sábado de manhã é o dia ouro**: visite entre 8h e 13h para aproveitar a Winter Garden Farmers Market, uma feira ao ar livre premiada com comidas artesanais, flores, frutas e música ao vivo.",
        "**Almoce no Plant Street Market**: é um mercado gastronômico coberto estilo food hall com várias opções ótimas (hambúrgueres, comida mexicana, cafés e a cervejaria artesanal Crooked Can).",
        "**Explore a Plant Street a pé**: a rua principal concentra lojinhas independentes, livrarias, sorveterias e cafés com mesas na calçada.",
        "**Alugue uma bicicleta**: se tiver tempo extra, vale alugar uma bike perto do centro para pedalar um trecho da West Orange Trail.",
      ],
    },
    {
      color: "citrus",
      icon: "camera",
      title: "Melhores lugares para fotos",
      list: [
        "**Letreiro e torre do relógio**: a torre de tijolos vermelhos no cruzamento da Plant Street com a trilha é o cartão-postal clássico da cidade.",
        "**Trilhos e vagão antigo**: perto do Central Florida Railroad Museum há um vagão de trem histórico restaurado que rende ótimos cliques.",
        "**Fachada do Garden Theatre**: o letreiro estilo vintage iluminado na Plant Street fica especialmente bonito no fim da tarde.",
        "**Fonte da Centennial Plaza**: o chafariz cercado por bancos e árvores no meio do centrinho é perfeito para fotos descontraídas em família.",
      ],
    },
  ],
});

const gameCards: StopCard[] = [
    {
      id: "parking-game",
      name: "Estacionamento para o jogo",
      icon: "parking",
      time: "17:30",
      parkingOptions: [
        {
          id: "garland-lot",
          name: "Garland Lot",
          address: "109 W Pine St, Orlando, FL 32801",
          walk: "5 a 7 min a pé",
          price: "**US$ 10 a 15** em eventos noturnos (após as 17h) e fins de semana",
          details: "Estacionamento aberto bem próximo à arena. A saída após o evento é bem mais rápida do que nos prédios-garagem, mas há poucas vagas: chegar cerca de **2 horas antes**.",
        },
        {
          id: "55-west-garage",
          name: "55 West Garage",
          address: "60 W Pine St, Orlando, FL 32801",
          walk: "~7 min a pé (2 quarteirões)",
          price: "Tarifa única de evento: **US$ 10** na hora ou **US$ 11** reservando antes",
          details: "Garagem coberta da prefeitura. Ponto negativo: o trânsito para sair dos andares superiores é lento logo depois de grandes shows ou jogos.",
        },
        {
          id: "central-blvd-garage",
          name: "Central Blvd. Garage",
          address: "53 W Central Blvd, Orlando, FL 32801",
          walk: "~7 min a pé",
          price: "Cerca de **US$ 10 a 11** em eventos noturnos",
          details: "Garagem pública bem localizada, com fácil acesso pela W Central Blvd.",
        },
        {
          id: "grove-park-lot",
          name: "Grove Park Lot",
          address: "521 W Central Blvd, Orlando, FL 32801",
          walk: "5 a 9 min a pé",
          price: "Em média **US$ 16** em jogos do Orlando Magic",
          details: "Fica do outro lado da linha férrea (perto também do Inter&Co Stadium). A vantagem é a saída rápida para a via expressa, sem pegar o miolo congestionado de Downtown.",
        },
        {
          id: "administration-garage-game",
          name: "Administration Garage",
          address: "300 Liberty Ave, Orlando, FL 32801",
          walk: "8 a 10 min a pé",
          price: "Tarifa fixa de cerca de **US$ 10** em noites de eventos",
          details: "Um pouco mais ao sul, perto da prefeitura. Garagem segura.",
        },
      ],
      sections: [
        {
          color: "gold",
          icon: "lightbulb",
          title: "Dica",
          paragraphs: [
            "Reserve pelo celular, com o **ParkMobile** ou o portal de estacionamento da City of Orlando. Em noites de jogo cheio, quem não reservou pode pagar mais na entrada da garagem.",
          ],
        },
        {
          color: "attn",
          icon: "alert",
          title: "Atenção",
          paragraphs: ["Valores e distâncias vêm de fontes de terceiros e podem mudar: **confirmar antes de ir**."],
        },
      ],
    },
    {
      id: "kia-center",
      name: "Kia Center: Magic x Cavaliers",
      icon: "target",
      time: "18:00",
      sections: [
        {
          color: "navy",
          icon: "parking",
          title: "Endereço",
          paragraphs: ["400 W Church St, Orlando, FL 32801."],
        },
        {
          color: "citrus",
          icon: "target",
          title: "Sobre",
          paragraphs: [
            "Jogo do Orlando Magic contra o Cleveland Cavaliers na quarta-feira, 16/12, **às 19h** (horário de Orlando).",
            "A arena **abriu em 2010** e se chamava Amway Center até dezembro de 2023. Tem 9 restaurantes e bares.",
          ],
        },
        {
          color: "gold",
          icon: "lightbulb",
          title: "Dica",
          paragraphs: [
            "Jante antes: comida e bebida de fora **não entram na arena**.",
            "As portas abrem cerca de **1h antes** do horário do ingresso (~18h). Chegar ao estacionamento **por volta das 17h30** dá tempo de caminhar e passar pela segurança.",
          ],
        },
        {
          color: "attn",
          icon: "alert",
          title: "Atenção",
          paragraphs: [
            "**Bolsas e recipientes não entram**, exceto pequenas bolsas médicas e de bebê. Leve só uma **clutch pequena** e deixe o restante no carro.",
            "Horário do jogo (19h) e das portas **não confirmados** em fonte oficial: conferir no ingresso.",
            "Fim do jogo estimado entre 21h30 e 22h.",
          ],
        },
      ],
    },
];

const WAKE_UP_TILE = { label: "Acordar", value: "7h00" };
const IHOP_TILE = { label: "IHOP", value: "~8h30" };
const RETURN_TILE = { label: "Volta", value: "22h00" };

/** A manhã é igual nas duas variações: café no IHOP e compras no Winter Garden. */
const dayPeriod: DayPeriod = {
  title: "Manhã",
  steps: [
    { kind: "transit", time: "08:00", duration: "~25 min", destinationName: "IHOP (International Dr)" },
    { kind: "stop", time: "08:30", stopId: "ihop-6005-international-dr", name: "Café da manhã no IHOP", icon: "burger" },
    { kind: "transit", time: "10:00", duration: "~30 min", destinationName: "Winter Garden Village" }, // REVISAR: tempo estimado
    { kind: "stop", time: "10:30", stopId: "village", name: "Winter Garden: Compras", icon: "bag" },
    { kind: "stop", time: UNDEFINED_TIME, stopId: "winter-garden-passeio", name: "Winter Garden: Passeio", icon: "tree" },
  ],
};

const dayNotes = [{ icon: "car" as const, text: "De carro: **~25 min** da casa até o IHOP (6005 International Dr), saindo **às 8h**." }];
const dayCards = [ihopCard, villageCard("10:30"), walkCard(UNDEFINED_TIME)];

export default {
  dateISO: "2026-12-16",
  day: 16,
  weekday: "Qua",
  liturgicalWeekday: "3ª sem. do Advento",
  reading: {
    label: "3ª sem. do Advento",
    oldTestamentReading: "Malaquias 3:16–4:6",
    epistleReading: "Atos 4:1–4",
    gospelReading: "João 3:17–21",
    psalm: "Salmo 125",
  },
  calendarTitle: "IHOP, Winter Garden e noite de jogo ou de compras",
  title: "IHOP, Winter Garden e noite em Orlando",
  split: ["compras", "turismo"],
  itinerary: {
    kind: "split",
    tracks: [
      {
        key: "noite-jogo",
        category: "compras",
        title: "IHOP, Winter Garden e jogo de basquete",
        mode: "schedule",
        summary: "Café da manhã no IHOP, compras no Winter Garden e, à noite, o jogo do Orlando Magic x Cleveland Cavaliers no Kia Center (400 W Church St), às 19h (horário de Orlando).",
        group: "Grupo todo de dia · os meninos no jogo à noite",
        journey: {
          tiles: [WAKE_UP_TILE, IHOP_TILE, { label: "Início do jogo", value: "19h00" }, RETURN_TILE],
          notes: dayNotes,
          alerts: [FREE_LUNCH_ALERT],
        },
        periods: [
          dayPeriod,
          {
            title: "Tarde",
            steps: [{ kind: "transit", time: "16:45", duration: "~35 min", destinationName: "Centro de Orlando (estacionamento)" }], // REVISAR: tempo estimado
          },
          {
            title: "Noite",
            steps: [
              { kind: "stop", time: "17:30", stopId: "parking-game", name: "Estacionamento", icon: "parking" },
              { kind: "stop", time: "18:00", stopId: "kia-center", name: "Entrada na arena", icon: "target" },
              { kind: "stop", time: "19:00", stopId: "kia-center", name: "Início do jogo: Magic x Cavaliers", icon: "target" },
              { kind: "transit", time: "22:00", destinationName: "Storey Lake Resort (volta)" },
            ],
          },
        ],
        cards: [...dayCards, ...gameCards],
      },
      {
        key: "noite-compras",
        category: "compras",
        title: "IHOP, Winter Garden e compras no shopping",
        mode: "schedule",
        summary: "Café da manhã no IHOP, compras no Winter Garden e, à noite, compras em um shopping.",
        group: "Grupo todo de dia · outro grupo nas compras à noite",
        journey: {
          tiles: [WAKE_UP_TILE, IHOP_TILE, { label: "Compras à noite", value: UNDEFINED_TIME }],
          notes: dayNotes,
          alerts: [FREE_LUNCH_ALERT],
        },
        periods: [
          dayPeriod,
          {
            title: "Noite",
            steps: [{ kind: "stop", time: UNDEFINED_TIME, stopId: "", name: "Compras no shopping (a definir)", icon: "bag" }],
          },
        ],
        cards: dayCards,
      },
    ],
  },
  options: [
    {
      id: "noite-do-jogo",
      label: "Noite do jogo",
      calendarTitle: "IHOP, Winter Garden e noite de jogo",
      supportLine: "Grupo todo de dia · **os meninos** no jogo à noite",
      trackKeys: ["noite-jogo"],
      isDefault: true,
    },
    {
      id: "noite-de-compras",
      label: "Noite de compras",
      calendarTitle: "IHOP, Winter Garden e compras à noite",
      supportLine: "Grupo todo de dia · **outro grupo** nas compras no shopping à noite",
      trackKeys: ["noite-compras"],
    },
  ],
} satisfies DayData;
