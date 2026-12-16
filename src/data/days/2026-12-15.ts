import { epicUniverseAttractions } from "../epicUniverseAttractions";
import type { DayData } from "../../types";

export default {
  dateISO: "2026-12-15",
  calendarTitle: "Epic Universe",
  day: 15,
  park: {
    name: "Epic Universe",
    departure: "8h30",
    opening: "10h",
    closing: "21h",
  },
  weekday: "Ter",
  liturgicalWeekday: "3ª sem. do Advento",
  category: "parque",
  reading: {
    label: "3ª sem. do Advento",
    oldTestamentReading: "2 Reis 2:9–22",
    epistleReading: "Atos 3:17–26",
    gospelReading: "Lucas 3:1–6",
    psalm: "Salmo 125",
  },
  title: "Epic Universe",
  itinerary: {
    kind: "checklist",
    parkId: "epic-universe",
    summary: "Primeira visita ao Epic Universe, na ordem do roteiro.",
    journey: {
      tiles: [{ label: "Acordar", value: "7h30" }, { label: "Sair de casa", value: "8h30" }, { label: "Chegada no parque", value: "9h20" }, { label: "Parque aberto", value: "10h–21h" }],
      notes: [
        { icon: "info", text: "Ida até os portões: mesmos horários do Universal Studios." },
      ],
      alerts: ["Confirmar no app o horário de abertura."],
    },
    attractions: epicUniverseAttractions,
  },
} satisfies DayData;
