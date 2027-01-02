// Presentation identities and bounded strategic preferences; no campaign schema changes.
const profile=(title,color,role,traits,priorities)=>Object.freeze({title,color,role,traits:Object.freeze(traits),priorities:Object.freeze(priorities)});
export const RIVAL_PERSONALITIES=Object.freeze({
 eastern:profile('The Countess','#795887','Diplomat',['calculating','charming','perceptive'],{diplomacy:5,expansion:2,development:3,military:2,commerce:4}),
 southern:profile('The Duchess','#9b783c','Expansionist',['ambitious','proud','impatient'],{diplomacy:2,expansion:5,development:2,military:4,commerce:2}),
 builder:profile('The Baron','#874638','Builder',['practical','stubborn','industrious'],{diplomacy:3,expansion:2,development:5,military:3,commerce:3}),
 northern:profile('The Knight','#586479','Military strategist',['honorable','disciplined','resolute'],{diplomacy:3,expansion:3,development:3,military:5,commerce:2}),
 merchant:profile('The Merchant','#41674e','Economist',['shrewd','humorous','opportunistic'],{diplomacy:4,expansion:2,development:3,military:2,commerce:5})
});
export function rivalPriority(house,dimension){return RIVAL_PERSONALITIES[house]?.priorities[dimension]??3;}

const royalRemarks={
  "merchant": [
    "A profitable arrangement for us both. Preferably more profitable for me.",
    "Even courtesy has a place in the ledger.",
    "I trust the arithmetic will be favorable.",
    "An interesting proposition. My accountant will be delighted.",
    "A pity. I had already sharpened my quill.",
    "So much for the value of a signature."
  ],
  "southern": [
    "I shall honor your court with my presence. Do have something suitable prepared.",
    "A little refinement in foreign affairs is most welcome.",
    "One appreciates a court that observes the proper courtesies.",
    "I shall consider it, once the invitations have been properly addressed.",
    "How unfortunate for your social calendar.",
    "I shall have the offending parchment removed."
  ],
  "eastern": [
    "Our interests appear to coincide. How wonderfully convenient.",
    "A thoughtful approach. I do appreciate foresight.",
    "Every courtesy tells me something about its sender.",
    "An intriguing possibility. I shall consider the implications.",
    "A decision worth remembering.",
    "How revealing. I shall adjust my expectations."
  ],
  "northern": [
    "My word is my bond. I trust yours is similarly constructed.",
    "Courtesy is a fine beginning to honorable dealings.",
    "Let our deeds speak as clearly as our letters.",
    "I shall weigh the proposal with due care.",
    "I respect a plainly stated refusal.",
    "A seal ought to mean rather more than wax."
  ],
  "builder": [
    "Perhaps we can settle this and get back to something useful.",
    "Good neighbors are rather more useful than grand speeches.",
    "Practical gestures are always welcome.",
    "Does it come with a plan, or merely a ribbon?",
    "Very well. Less paperwork.",
    "Another agreement in need of repairs."
  ]
};
export function royalRemark(house,context,trust,turn){
 const lines=royalRemarks[house];if(!lines)return '';
 if(context==='end')return lines[5];
 if(context==='decline')return lines[4];
 if(context==='propose')return lines[3];
 if(context==='gift')return lines[trust>=20?1:2];
 if(trust<=-20)return ({merchant:'I prefer a signed agreement to an expensive misunderstanding.',southern:'Even an awkward acquaintance may observe proper etiquette.',eastern:'I have not forgotten our differences. That is precisely why I write.',northern:'A difficult peace is still worth considering.',builder:'We need not like each other to get something done.'})[house];
 return lines[trust>=20?1:turn%2===0?0:2];
}
