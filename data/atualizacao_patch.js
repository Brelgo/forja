// Gerado por data/robo/aplicar_patch.py (o robô de patch, F13-T74). Não editar à mão:
// o que mudou na fonte de 16.23.1 para 16.24.1 e passou na regra de segurança (docs/robo_de_patch.md).
window.ATUALIZACAO_PATCH = {
 "de": "16.23.1",
 "para": "16.24.1",
 "gerado": "2026-12-15T10:51:28Z",
 "catalogo": {
  "patch": "16.23.1",
  "sha256": "f4b8456559561fc7cb1925e9511c59f307c0cf91b013d9a2f65b798db98d4c19"
 },
 "fonte": {
  "wiki": {
   "de": 4095269,
   "para": 4101433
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
   "slug": "bloodthirster",
   "item": "Sedenta por Sangue",
   "campo": "efeito Ichorshield",
   "porque": "mudou na wiki: o texto",
   "antes": "Convert the {{tip|healing}} received from {{sti|life steal}} in excess of {{as|'''maximum''' health}} into a {{tip|shield}} for up to {{pp|165 + (315-165)/10*(x-1)|1;9 to 20 by 1|formula=165 base, then +15 per level starting from level 9.}}, which lasts until destroyed.",
   "depois": "Convert the {{tip|healing}} received from {{sti|life steal}} in excess of {{as|'''maximum''' health}} into a {{tip|shield}} for up to {{pplevel|165 to 315|1;9 to 18 by 1|formula=165 base, then +15 per level starting from level 9.}}, which lasts until destroyed."
  },
  {
   "slug": "echoes-of-helia",
   "item": "Ecos de Helia",
   "campo": "efeito Soul Siphon",
   "porque": "mudou na wiki: o texto",
   "antes": "Gain 30% of {{tt|pre-mitigation damage|Damage calculated before modifiers}} dealt to champions as ''Soul Charges'', up to {{pp|80 to 250|tooltipSize=20}}. {{tip|Healing}} or {{tip|shielding}} an allied champion ''(excluding yourself)'' consumes all charges to heal them equal to the consumed amount.",
   "depois": "Gain 30% of {{tt|pre-mitigation damage|Damage calculated before modifiers}} dealt to champions as ''Soul Charges'', up to {{pplevel|80 to 250|extendtolevel=20}}. {{tip|Healing}} or {{tip|shielding}} an allied champion ''(excluding yourself)'' consumes all charges to heal them equal to the consumed amount."
  },
  {
   "slug": "hextech-gunblade",
   "item": "Pistola Laminar Hextec",
   "campo": "efeito Lightning Bolt",
   "porque": "mudou na wiki: o texto",
   "antes": "Shocks the target enemy champion with a bolt of lightning, dealing {{as|{{pp|175 to 253|tooltipSize=20}}|magic damage}} {{as|(+ 30% AP)}} {{as|magic damage}} and {{tip|slow|slowing}} them by 25% for {{fd|1.5}} seconds.",
   "depois": "Shocks the target enemy champion with a bolt of lightning, dealing {{as|{{pplevel|175 to 253|extendtolevel=20}}|magic damage}} {{as|(+ 30% AP)}} {{as|magic damage}} and {{tip|slow|slowing}} them by 25% for {{fd|1.5}} seconds."
  },
  {
   "slug": "kraken-slayer",
   "item": "Mata-Cráquens",
   "campo": "efeito Bring It Down",
   "porque": "mudou na wiki: o texto",
   "antes": "Basic attacks {{rd|[[on-hit]]|[[on-attack]]}} grant a stack for 4 seconds, up to 2 stacks. At 2 stacks, the next basic attack consumes all stacks to deal {{as|{{rd|150 + 5*(x-1) for 13|0.8*(150 + 5*(x-1)) for 13|levels=1;9 to 20|pp=true}} '''bonus''' physical damage|physical damage}} on-hit, increased by {{pp|0 to 75 by 5|0 to 100|key=%|color=health|type=target's '''missing''' health|key1=%}}, for up to {{as|{{rd|1.75*(150 + 5*(x-1)) for 13|0.8*1.75*(150 + 5*(x-1)) for 13|levels=1;9 to 20|pp=true}} '''bonus''' physical damage|physical damage}}.",
   "depois": "Basic attacks {{rd|[[on-hit]]|[[on-attack]]}} grant a stack for 4 seconds, up to 2 stacks. At 2 stacks, the next basic attack consumes all stacks to deal {{as|{{rd|150 + 5*(x-1)|0.8*(150 + 5*(x-1))|levels=1;9 to 18 by 1|pp=level}} '''bonus''' physical damage|physical damage}} on-hit, increased by {{pp|0 to 75 by 5|0 to 100|key=%|color=health|type=target's '''missing''' health|key1=%}}, for up to {{as|{{rd|1.75*(150 + 5*(x-1))|0.8*1.75*(150 + 5*(x-1))|levels=1;9 to 18 by 1|pp=level}} '''bonus''' physical damage|physical damage}}."
  },
  {
   "slug": "protoplasm-harness",
   "item": "Couraça Protoplasmática",
   "campo": "efeito Lifeline",
   "porque": "mudou na wiki: o texto",
   "antes": "If you would take damage that would reduce you below {{as|30% of your '''maximum''' health}}, you first gain {{as|{{pp|100 to 300|tooltipSize=20}} '''bonus''' health}} for 5 seconds and {{tip|heal}} yourself for {{pp|100 to 400|tooltipSize=20|color=heal}} {{as|(+ 175% '''bonus''' armor)}} {{as|(+ 175% '''bonus''' magic resistance)}} over the same duration, during which you also gain 15% increased [[size]], {{as|10% '''bonus''' movement speed}}, and 25% {{tip|tenacity}}.",
   "depois": "If you would take damage that would reduce you below {{as|30% of your '''maximum''' health}}, you first gain {{as|{{pplevel|100 to 300|extendtolevel=20}} '''bonus''' health}} for 5 seconds and {{tip|heal}} yourself for {{pplevel|100 to 400|extendtolevel=20|color=heal}} {{as|(+ 175% '''bonus''' armor)}} {{as|(+ 175% '''bonus''' magic resistance)}} over the same duration, during which you also gain 15% increased [[size]], {{as|10% '''bonus''' movement speed}}, and 25% {{tip|tenacity}}."
  },
  {
   "slug": "statikk-shiv",
   "item": "Faca de Statikk",
   "campo": "efeito Electrospark",
   "porque": "mudou na wiki: o texto",
   "antes": "When fully {{tip|Energized}}, your next basic attack on-hit is empowered to form chain lightning, dealing {{as|60 '''bonus''' magic damage}}, increased to {{as|90|magic damage}} against non-champions. This bounces to the closest target within 500 units, repeating from the new target to strike up to {{pp|4 to 8 by 1|1;6;10;14;20}} targets, dealing the same damage and applying {{tip|on-hit}} effects to secondary targets hit.",
   "depois": "When fully {{tip|Energized}}, your next basic attack on-hit is empowered to form chain lightning, dealing {{as|60 '''bonus''' magic damage}}, increased to {{as|90|magic damage}} against non-champions. This bounces to the closest target within 500 units, repeating from the new target to strike up to {{pp|4; then+x|1;6;10;14;20|displaymaxlevel=default}} targets, dealing the same damage and applying {{tip|on-hit}} effects to secondary targets hit."
  },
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
