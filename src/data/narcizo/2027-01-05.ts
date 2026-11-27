import { attentionSection, FAMILIA_NARCIZO, listSection, stop } from "./builders";
import type { NarcizoDay } from "./types";

export default {
  origem: "narcizo",
  cidade: "Nova York",
  dateISO: "2027-01-05",
  calendarTitle: "Últimas compras e voo de volta",
  day: 5,
  weekday: "Ter",
  liturgicalWeekday: "",
  reading: {
    label: "Dias ao redor da Epifania",
    oldTestamentReading: "Provérbios 22:1–9",
    epistleReading: "Tiago 4:11–17",
    gospelReading: "Lucas 6:27–31",
    psalm: "Salmo 110",
  },
  category: "compras",
  title: "Últimas compras e voo de volta",
  itinerary: {
    kind: "schedule",
    summary: "Check-out com guarda de malas, últimas compras e fotos em Manhattan, e saída para o JFK. De volta a São Paulo em dois voos: Rafael e Isabela às 19h10 (LA 8181) e Silvana e Gabriel às 19h25 (DL 6052).",
    group: FAMILIA_NARCIZO,
    journey: {
      tiles: [
        { label: "Saída para o JFK", value: "13h15" },
        { label: "Chegada ao aeroporto", value: "14h30" },
        { label: "Voo Rafael e Isabela", value: "19h10" },
        { label: "Voo Silvana e Gabriel", value: "19h25" },
      ],
      notes: [
        { icon: "return", text: "Meta de chegada ao aeroporto: entre **14h30 e 15h00**." },
        { icon: "transit", text: "São **dois voos diferentes**: LA 8181 (Rafael e Isabela, 19h10) e DL 6052 (Silvana e Gabriel, 19h25, JFK Terminal 4)." },
        { icon: "info", text: "Chegada a São Paulo (GRU) às **7h00 de 06/01**, nos dois voos." },
      ],
      alerts: [
        "Guarda de malas em 05/01 e transporte para o JFK ainda a confirmar.",
        "Reconfirmar voos, terminais e portões 48 horas antes do embarque.",
      ],
    },
    periods: [
      {
        title: "Manhã",
        steps: [
          stop("07:30", "Acordar e arrumar as malas", "house"),
          stop("08:00", "Café", "burger"),
          stop("08:30", "Check-out e guarda de malas (8h30–9h00)", "house"),
          stop("09:00", "Seguir para Manhattan", "parking"),
          stop("09:30", "Últimas compras e fotos (9h30–11h00)", "bag"),
        ],
      },
      {
        title: "Tarde",
        steps: [
          stop("11:00", "Almoço cedo", "burger"),
          stop("11:45", "Voltar ao hotel e buscar as malas", "house"),
          stop("12:15", "Organizar as bagagens e pedir o carro (12h15–13h15)", "parking"),
          stop("13:15", "Saída para o JFK", "parking", "jfk"),
          stop("14:30", "Meta de chegada ao aeroporto (14h30–15h00)", "target"),
        ],
      },
      {
        title: "Noite",
        steps: [
          stop("19:10", "Voo LA 8181 JFK → GRU (Rafael e Isabela)", "target", "voos-retorno"),
          stop("19:25", "Voo DL 6052 JFK → GRU (Silvana e Gabriel)", "target", "voos-retorno"),
        ],
      },
    ],
    cards: [
      {
        id: "voos-retorno",
        name: "Voos de volta • Nova York → São Paulo",
        icon: "target",
        time: "19:10",
        address: "Aeroporto JFK, Nova York",
        sections: [
          listSection("navy", "target", "Silvana e Gabriel", [
            "Delta DL 6052, operado pela LATAM",
            "JFK Terminal 4 → GRU Terminal 3",
            "19h25 de 05/01 → 07h00 de 06/01",
            "Reserva: veja no e-mail ou no app da Delta",
          ]),
          listSection("navy", "target", "Rafael e Isabela", [
            "LATAM LA 8181 • JFK → GRU (terminal não informado no resumo dos voos)",
            "19h10 de 05/01 → 07h00 de 06/01",
            "Reserva: veja no e-mail ou no app da LATAM",
          ]),
          listSection("citrus", "bag", "Bagagem", [
            "Rafael e Isabela: Rafael tem item pessoal + mala pequena de 12 kg + 1 mala despachada de 23 kg (confirmada); confirmar separadamente a franquia da Isabela",
            "Silvana e Gabriel: bagagem não confirmada; conferir ida e volta. A tarifa Light não comprova mala despachada",
          ]),
          listSection("attn", "alert", "Pendências dos voos", [
            "Reconfirmar no aplicativo da Delta o DL 6052 de Silvana e Gabriel: JFK 19h25 de 05/01 → GRU 7h00 de 06/01",
            "Reconfirmar na LATAM o LA 8181 de Rafael e Isabela: JFK 19h10 de 05/01 → GRU 7h00 de 06/01",
            "Baixar os aplicativos Delta e LATAM e manter as reservas salvas",
            "Fazer o check-in on-line assim que cada companhia liberar",
            "Salvar os cartões de embarque no celular e também imprimir uma cópia",
            "Reconfirmar horários, terminais e portões 48 horas antes",
            "Não despachar passaportes, dinheiro, remédios, carregadores ou documentos",
          ]),
        ],
      },
      {
        id: "jfk",
        name: "Transporte para o JFK",
        icon: "parking",
        time: "13:15",
        address: "Aeroporto JFK, Nova York",
        sections: [
          listSection("citrus", "lightbulb", "Alternativa econômica", [
            "Metrô até Jamaica/Sutphin Blvd e AirTrain JFK: 60 a 80 min",
            "Não usar Big Bus no dia do voo",
          ]),
          attentionSection("Transporte para o JFK e guarda de malas em 05/01 ainda não marcados como confirmados no guia."),
        ],
      },
    ],
  },
} satisfies NarcizoDay;
