// Display only: never use formatted values in economic calculations.
export function fmt(n){
 if(!Number.isFinite(n))return 'Unavailable';
 if(n<0)return '-'+fmt(-n);
 if(n<1000)return Math.floor(n).toLocaleString('en-US');
 const units=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
 let i=Math.floor(Math.log10(n)/3);
 if(i>=units.length)return n.toExponential(2);
 let value=Number((n/10**(i*3)).toFixed(2));
 if(value>=1000){i++;value=1}
 return i>=units.length?n.toExponential(2):value.toLocaleString('en-US',{maximumFractionDigits:2})+' '+units[i];
}
