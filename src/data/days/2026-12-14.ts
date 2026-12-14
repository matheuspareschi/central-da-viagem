import { mapSearchUrl } from "../../lib/maps";
import type { DayData, StopCard } from "../../types";

const FREE_LUNCH_ALERT = "**Almoço livre**: cada um come quando quiser, com os snacks do carro ou algo rápido no local.";

const dayCards: StopCard[] = [
    {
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
    },
    {
      id: "outlet-international-premium",
      link: mapSearchUrl("Orlando International Premium Outlets", "4951 International Dr, Orlando, FL 32819"),
      name: "Orlando International Premium Outlets",
      icon: "bag",
      time: "10:15",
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
    },
];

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
  calendarTitle: "IHOP e International Premium Outlets",
  category: "compras",
  title: "IHOP e International Premium Outlets",
  itinerary: {
    kind: "schedule",
    summary: "Café da manhã no IHOP e compras no Orlando International Premium Outlets, que abre às 10h.",
    group: "Grupo todo",
    journey: {
      tiles: [{ label: "Acordar", value: "7h00" }, { label: "Sair de casa", value: "8h00" }, { label: "IHOP", value: "~8h30" }, { label: "Outlet", value: "10h15" }],
      notes: [{ icon: "car", text: "De carro: **~25 min** da casa até o IHOP (6005 International Dr), saindo **às 8h**." }],
      alerts: [FREE_LUNCH_ALERT],
    },
    periods: [
      {
        title: "Manhã",
        steps: [
          { kind: "transit", time: "08:00", duration: "~25 min", destinationName: "IHOP (International Dr)" },
          { kind: "stop", time: "08:30", stopId: "ihop-6005-international-dr", name: "Café da manhã no IHOP", icon: "burger" },
          { kind: "transit", time: "10:00", duration: "11 min", destinationName: "Orlando International Premium Outlets" },
          { kind: "stop", time: "10:15", stopId: "outlet-international-premium", name: "Orlando International Premium Outlets", icon: "bag" },
        ],
      },
    ],
    cards: dayCards,
  },
} satisfies DayData;
