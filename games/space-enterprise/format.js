// Fixed-point display only; input is microcredits.
export function fmt(n){
 if(n<0n)return '-'+fmt(-n);
 const scale=1000000n,whole=n/scale;
 if(whole<1000n)return whole.toString();
 const suffix=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','UDc','DDc','TDc','QaDc'];
 let i=Math.floor((whole.toString().length-1)/3),d=scale*10n**BigInt(i*3),v=(n*100n+d/2n)/d;
 if(v>=100000n){i++;v=100n}
 if(i>=suffix.length){let exponent=whole.toString().length-1,den=scale*10n**BigInt(exponent),m=(n*100n+den/2n)/den;if(m>=1000n){m=100n;exponent++}return (m/100n)+'.'+(m%100n).toString().padStart(2,'0')+'e+'+exponent}
 return (v/100n).toString()+((v%100n)?'.'+(v%100n).toString().padStart(2,'0').replace(/0$/,''):'')+' '+suffix[i]
}
