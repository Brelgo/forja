// Gerado por data/robo/aplicar_patch.py (o robô de patch, F13-T74). Não editar à mão:
// o que mudou na fonte de 16.23.1 para 16.24.1 e passou na regra de segurança (docs/robo_de_patch.md).
window.ATUALIZACAO_PATCH = {
 "de": "16.23.1",
 "para": "16.24.1",
 "gerado": "2026-12-12T06:35:07Z",
 "catalogo": {
  "patch": "16.23.1",
  "sha256": "f4b8456559561fc7cb1925e9511c59f307c0cf91b013d9a2f65b798db98d4c19"
 },
 "fonte": {
  "wiki": {
   "de": 4095269,
   "para": 4100982
  },
  "ddragon": {
   "de": "16.23.1",
   "para": "16.24.1"
  }
 },
 "itens": {
  "iceborn-gauntlet": {
   "campos": {
    "attributes": [
     {
      "raw": "+300 de Vida",
      "value": 300,
      "unit": "flat",
      "stat": "Vida",
      "scaling": null
     },
     {
      "raw": "+50 de Armadura",
      "value": 50,
      "unit": "flat",
      "stat": "Armadura",
      "scaling": null
     },
     {
      "raw": "+20 de Aceleração de Habilidade",
      "value": 20,
      "unit": "flat",
      "stat": "Aceleração de Habilidade",
      "scaling": null
     }
    ]
   },
   "mudou": [
    {
     "campo": "Aceleração de Habilidade",
     "de": 15,
     "para": 20,
     "fonte": "wiki"
    }
   ],
   "contaVelha": [
    "costAnalysis",
    "itemClass",
    "masterwork"
   ],
   "base": {
    "attributes": [
     {
      "raw": "+300 de Vida",
      "value": 300,
      "unit": "flat",
      "stat": "Vida",
      "scaling": null
     },
     {
      "raw": "+50 de Armadura",
      "value": 50,
      "unit": "flat",
      "stat": "Armadura",
      "scaling": null
     },
     {
      "raw": "+15 de Aceleração de Habilidade",
      "value": 15,
      "unit": "flat",
      "stat": "Aceleração de Habilidade",
      "scaling": null
     }
    ]
   }
  }
 },
 "aConferir": [
  {
   "slug": "terminus",
   "item": "Terminus",
   "campo": "efeito Shadow",
   "porque": "mudou na wiki: o texto",
   "antes": "Basic attacks deal {{as|30|magic damage}} {{as|(+10% '''bonus''' AD)}} {{as|(+ 10% AP)}} {{as|'''bonus''' magic damage}} [[on-hit]].",
   "depois": "Basic attacks deal {{as|30|magic damage}} {{as|(+ 10% '''bonus''' AD)}} {{as|(+ 10% AP)}} {{as|'''bonus''' magic damage}} [[on-hit]]."
  }
 ],
 "novos": []
};
