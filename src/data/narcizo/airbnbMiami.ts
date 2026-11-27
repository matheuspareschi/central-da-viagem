import type { DetailSection } from "../../types";
import { listSection, textSection } from "./builders";

/**
 * Instruções de acesso do Airbnb de Miami (mensagem do anfitrião): usadas no check-in (25/12) e no checkout (28/12).
 * Os códigos das portas ficam de fora de propósito: o app é público, então eles são lidos no celular, na mensagem do Airbnb.
 */

export const entradaPredioAirbnb: DetailSection = textSection(
  "attn",
  "alert",
  "Importante: onde fica a entrada",
  "A entrada do edifício fica na esquina da **7th St** com a **Washington Ave**, entre os restaurantes **Esquina Cubana** e **La Ventana**. O nome do prédio é **THE HAMPTON**.",
);

export const codigosNoCelularAirbnb: DetailSection = textSection(
  "attn",
  "alert",
  "Códigos de acesso: veja no celular",
  "Os códigos do portão e da porta **não estão neste app**. Confira a mensagem do anfitrião no app do Airbnb e salve uma captura de tela antes de chegar.",
);

export const acessoPredioAirbnb: DetailSection = listSection("navy", "house", "Acesso ao edifício", [
  "No portão, digite o código de acesso (mensagem do Airbnb)",
  "Pegue o elevador para o 2º andar",
  "Sua unidade é a nº **210**",
  "Problema com o elevador: o mesmo código do portão destranca a porta da escada, à esquerda da entrada",
]);

export const portaApartamentoAirbnb: DetailSection = listSection("navy", "house", "Porta do apartamento", [
  "Digite o código da porta (mensagem do Airbnb) e pressione a fechadura",
  "Para trancar do lado de fora, pressione o botão na parte superior do teclado e mantenha a porta fechada",
]);

export const wifiAirbnb: DetailSection = listSection("gold", "lightbulb", "Wi-Fi", [
  "Rede: 96242B-5",
  "Senha: CP20302662FN",
]);
