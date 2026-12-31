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
