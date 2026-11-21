import type { LocalizedGameTextMap } from "@open-party-lab/game-core";

export const catalogText = {
  "de": {
    "displayName": "Magic Arena",
    "description": "Rundenbasierte 3D-Hex-Taktik mit Karten, Wasserlöchern und verdeckter Planung.",
    "visual": {
      "eyebrow": "Magie"
    }
  },
  "en": {
    "displayName": "Magic Arena",
    "description": "Turn-based 3D hex tactics with cards, water hazards and secret planning.",
    "visual": {
      "eyebrow": "Magic"
    },
    "lobbySetup": {
      "title": "Magic Arena setup",
      "description": "Choose how turns are played.",
      "fields": {
        "planningMode": {
          "label": "Turn planning",
          "options": {
            "planned": {
              "label": "Plan ahead",
              "description": "Plan all four turns in secret, then resolve them together."
            },
            "sequential": {
              "label": "One turn at a time",
              "description": "Players take turns, with each move resolving immediately."
            }
          }
        }
      }
    }
  },
  "es": {
    "displayName": "Arena mágica", "description": "Táctica hexagonal 3D por turnos con cartas, peligros de agua y planificación secreta.",
    "visual": { "eyebrow": "Magia" },
    "lobbySetup": { "title": "Configuración de Arena mágica", "description": "Elige cómo se juegan los turnos.", "fields": { "planningMode": { "label": "Planificación del turno", "options": { "planned": { "label": "Planificar", "description": "Planificad en secreto los cuatro turnos y resolvedlos juntos." }, "sequential": { "label": "Un turno a la vez", "description": "Jugad por turnos y resolved cada movimiento al instante." } } } } }
  },
  "fr": {
    "displayName": "Arène magique", "description": "Tactique hexagonale 3D au tour par tour avec cartes, dangers aquatiques et planification secrète.",
    "visual": { "eyebrow": "Magie" },
    "lobbySetup": { "title": "Configuration de l’Arène magique", "description": "Choisissez le déroulement des tours.", "fields": { "planningMode": { "label": "Planification du tour", "options": { "planned": { "label": "Planifier à l’avance", "description": "Planifiez secrètement les quatre tours, puis résolvez-les ensemble." }, "sequential": { "label": "Un tour à la fois", "description": "Jouez chacun votre tour et résolvez chaque mouvement immédiatement." } } } } }
  },
  "pt-BR": {
    "displayName": "Arena mágica", "description": "Tática hexagonal 3D por turnos com cartas, perigos de água e planejamento secreto.",
    "visual": { "eyebrow": "Magia" },
    "lobbySetup": { "title": "Configuração da Arena mágica", "description": "Escolha como os turnos serão jogados.", "fields": { "planningMode": { "label": "Planejamento do turno", "options": { "planned": { "label": "Planejar antes", "description": "Planejem os quatro turnos em segredo e depois resolvam tudo juntos." }, "sequential": { "label": "Um turno por vez", "description": "Joguem em sequência, resolvendo cada movimento imediatamente." } } } } }
  }
} satisfies LocalizedGameTextMap;
