import { islandsAttractions } from "../islandsAttractions";
import type { DayData, DayPeriod, JourneyNote, StopCard } from "../../types";

const RETURN_TILE = { label: "Volta", value: "22h00" };
const LEAVE_ISLANDS_TILE = { label: "Sair do Islands", value: "16h45" }; // REVISAR: horário estimado para chegar ao estacionamento às 17h30

const NIGHT_NOTE: JourneyNote = {
  icon: "info",
  text: "Os dois locais da noite (Kia Center e Dr. Phillips Center) ficam a **poucos quarteirões** um do outro.",
};

const leaveIslandsPeriod = (destinationName: string): DayPeriod => ({
  title: "Tarde",
  steps: [{ kind: "transit", time: "16:45", duration: "~30 min", destinationName }], // REVISAR: tempo de deslocamento estimado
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

const christmasCards: StopCard[] = [
    {
      id: "administration-garage",
      address: "300 Liberty Ave, Orlando, FL 32801",
      name: "Administration Garage",
      icon: "parking",
      time: "17:30",
      sections: [
        {
          color: "navy",
          icon: "parking",
          title: "Endereço e estacionamento",
          paragraphs: [
            "Administration Garage (Administration Center Garage), 300 Liberty Ave, Orlando, FL 32801.",
            "Fica perto da prefeitura, no centro de Orlando.",
          ],
        },
        {
          color: "attn",
          icon: "alert",
          title: "Atenção",
          paragraphs: [
            "Valor no dia do evento **não confirmado**: a cidade de Orlando vende o estacionamento de eventos pelo site orlando.gov. Conferir antes.",
          ],
        },
      ],
    },
    {
      id: "dr-phillips-center",
      name: "Dr. Phillips Center: Frontyard Holiday Festival",
      icon: "tree",
      time: "17:30",
      sections: [
        {
          color: "navy",
          icon: "parking",
          title: "Endereço",
          paragraphs: ["445 S Magnolia Ave, Orlando, FL 32801 (entre as ruas W South e E Anderson)."],
        },
        {
          color: "citrus",
          icon: "tree",
          title: "Sobre",
          paragraphs: [
            "Festival **gratuito** de 27/11 a 31/12/2026, com música ao vivo, filmes de Natal, comidinhas sazonais, luzes e neve artificial todas as noites.",
          ],
        },
        {
          color: "gold",
          icon: "lightbulb",
          title: "Dica",
          paragraphs: [
            "Vá depois do pôr do sol (**por volta das 17h30**) para ver as luzes acesas.",
            "Combine com o grupo do jogo o **ponto e o horário** de encontro.",
          ],
        },
        {
          color: "attn",
          icon: "alert",
          title: "Atenção",
          paragraphs: [
            "A programação exata do dia 16 **ainda não foi divulgada**: conferir perto da data.",
            "Distância a pé até o Kia Center **não confirmada**.",
          ],
        },
      ],
    },
];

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
  calendarTitle: "Islands of Adventure e noite de jogo ou de natal",
  title: "Islands of Adventure e noite em Orlando",
  split: ["parque", "turismo"],
  itinerary: {
    kind: "split",
    tracks: [
      {
        key: "islands-of-adventure",
        category: "parque",
        title: "Islands of Adventure",
        mode: "checklist",
        parkId: "islands-of-adventure",
        park: {
          name: "Islands of Adventure",
          departure: "8h10",
          opening: "9h",
          closing: "19h",
        },
        summary: "Primeira visita ao Islands of Adventure, na ordem do roteiro.",
        journey: {
          tiles: [{ label: "Acordar", value: "7h10" }, { label: "Sair de casa", value: "8h10" }, { label: "Estacionamento abre", value: "8h00" }, { label: "Parque aberto", value: "9h–19h" }],
          notes: [],
          alerts: [],
        },
        attractions: islandsAttractions,
      },
      {
        key: "noite-jogo",
        category: "turismo",
        title: "Orlando Magic no Kia Center",
        mode: "schedule",
        summary: "Jogo do Orlando Magic x Cleveland Cavaliers no Kia Center (400 W Church St), às 19h (horário de Orlando).",
        group: "Os meninos",
        journey: {
          tiles: [LEAVE_ISLANDS_TILE, { label: "Início do jogo", value: "19h00" }, RETURN_TILE],
          notes: [NIGHT_NOTE],
          alerts: [],
        },
        periods: [
          leaveIslandsPeriod("Centro de Orlando (estacionamento)"),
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
        cards: gameCards,
      },
      {
        key: "noite-natal",
        category: "turismo",
        title: "Decoração de Natal no Dr. Phillips Center",
        mode: "schedule",
        summary: "Decoração de Natal (Frontyard Holiday Festival, gratuito) no Dr. Phillips Center (445 S Magnolia Ave).",
        group: "Outro grupo",
        journey: {
          tiles: [LEAVE_ISLANDS_TILE, { label: "Chegada", value: "17h30" }, RETURN_TILE],
          notes: [NIGHT_NOTE],
          alerts: [],
        },
        periods: [
          leaveIslandsPeriod("Administration Garage (centro de Orlando)"),
          {
            title: "Noite",
            steps: [
              { kind: "stop", time: "17:30", stopId: "administration-garage", name: "Estacionamento: Administration Garage", icon: "parking" },
              { kind: "stop", time: "17:45", stopId: "dr-phillips-center", name: "Frontyard Holiday Festival", icon: "tree" },
              { kind: "transit", time: "22:00", destinationName: "Storey Lake Resort (volta)" },
            ],
          },
        ],
        cards: christmasCards,
      },
    ],
  },
  options: [
    {
      id: "noite-do-jogo",
      label: "Noite do jogo",
      calendarTitle: "Islands of Adventure e noite de jogo",
      supportLine: "Islands de dia · **os meninos** no jogo à noite",
      trackKeys: ["islands-of-adventure", "noite-jogo"],
      isDefault: true,
    },
    {
      id: "noite-de-natal",
      label: "Noite de Natal",
      calendarTitle: "Islands of Adventure e noite de natal",
      supportLine: "Islands de dia · **outro grupo** na decoração à noite",
      trackKeys: ["islands-of-adventure", "noite-natal"],
    },
  ],
} satisfies DayData;
