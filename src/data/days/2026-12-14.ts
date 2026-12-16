import { mapSearchUrl } from "../../lib/maps";
import type { DayData, StopCard } from "../../types";

const FREE_LUNCH_ALERT = "**Almoço livre**: cada um come quando quiser, com os snacks do carro ou algo rápido no local.";

const outletCard: StopCard = {
  id: "outlet-international-premium",
  link: mapSearchUrl("Orlando International Premium Outlets", "4951 International Dr, Orlando, FL 32819"),
  name: "Orlando International Premium Outlets",
  icon: "bag",
  time: "10:00",
  shopRegionId: "international-premium-outlets",
  sections: [
    {
      color: "navy",
      icon: "parking",
      title: "Endereço e estacionamento",
      paragraphs: [
        "4951 International Dr, Orlando, FL 32819, no extremo norte da International Drive, perto da I-4.",
        "Cerca de 3.000 vagas: **chegar na abertura** ajuda a achar vaga.",
      ],
    },
    {
      color: "citrus",
      icon: "bag",
      title: "Lojas",
      list: [
        "Mais de 180 lojas.",
        "Entre as lojas do diretório: **adidas, PUMA, Converse**, Foot Locker, Crocs, Fossil, Brooks Brothers, BOSS, Banana Republic e Armani.",
        "Seguir a aba International Premium Outlets da planilha Compras_na_Florida__2026.xlsx, com as **lojas ⭐ primeiro**.",
      ],
    },
    {
      color: "gold",
      icon: "lightbulb",
      title: "Horário",
      paragraphs: [
        "Horário normal: segunda a sábado, **das 10h às 21h**. Em dezembro pode variar.",
      ],
    },
    {
      color: "attn",
      icon: "alert",
      title: "Atenção",
      paragraphs: [
        "Confirmar o **horário do dia 14** no site do outlet.",
      ],
    },
  ],
};

export default {
  dateISO: "2026-12-14",
  day: 14,
  weekday: "Seg",
  liturgicalWeekday: "3ª sem. do Advento",
  reading: {
    label: "3ª sem. do Advento",
    oldTestamentReading: "1 Reis 18:1–18",
    epistleReading: "Atos 3:11–16",
    gospelReading: "Mateus 3:1–6",
    psalm: "Salmo 125",
  },
  calendarTitle: "International Premium Outlets",
  category: "compras",
  title: "International Premium Outlets",
  itinerary: {
    kind: "schedule",
    summary: "Compras no Orlando International Premium Outlets, que abre às 10h.",
    group: "Grupo todo",
    journey: {
      tiles: [{ label: "Acordar", value: "8h30" }, { label: "Sair de casa", value: "9h30" }, { label: "Outlet", value: "10h" }],
      notes: [{ icon: "car", text: "De carro: **~25 min** da casa até o outlet." }], // REVISAR: tempo e horários estimados
      alerts: [FREE_LUNCH_ALERT],
    },
    periods: [
      {
        title: "Manhã",
        steps: [
          { kind: "transit", time: "09:30", duration: "~25 min", destinationName: "Orlando International Premium Outlets" },
          { kind: "stop", time: "10:00", stopId: "outlet-international-premium", name: "Orlando International Premium Outlets", icon: "bag" },
        ],
      },
    ],
    cards: [outletCard],
  },
} satisfies DayData;
