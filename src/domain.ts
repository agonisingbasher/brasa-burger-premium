import {options,restaurant} from './config';
export type CartItem={id:string;name:string;unitPrice:number;quantity:number;details?:string};
export type Builder={bread:string;meat:string;cheese:string;extras:string[]};
export type Fulfillment='delivery'|'pickup';
export type Customer={name:string;phone:string;address:string;notes:string};
export const money=(cents:number)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(cents/100);
export const initialBuilder:Builder={bread:'brioche',meat:'single',cheese:'cheddar',extras:[]};
const pick=(group:typeof options.bread,id:string)=>group.find(o=>o.id===id);
export function buildBurger(b:Builder){
 const list=[pick(options.bread,b.bread),pick(options.meat,b.meat),pick(options.cheese,b.cheese),...options.extras.filter(e=>b.extras.includes(e.id))].filter((v):v is NonNullable<typeof v>=>!!v);
 return {id:'custom-'+[b.bread,b.meat,b.cheese,...options.extras.filter(e=>b.extras.includes(e.id)).map(e=>e.id)].join('-'),name:'Meu '+restaurant.name,unitPrice:list.reduce((sum,o)=>sum+o.price,0),details:list.map(o=>o.label).join(', ')};
}
export function addCart(cart:CartItem[],item:Omit<CartItem,'quantity'>,quantity=1):CartItem[]{
 if(!Number.isInteger(quantity)||quantity<1)return cart;
 const existing=cart.find(x=>x.id===item.id);return existing?cart.map(x=>x.id===item.id?{...x,quantity:Math.min(99,x.quantity+quantity)}:x):[...cart,{...item,quantity:Math.min(99,quantity)}];
}
export function setQuantity(cart:CartItem[],id:string,quantity:number){return cart.map(x=>x.id===id?{...x,quantity:Number.isFinite(quantity)?Math.max(0,Math.min(99,Math.trunc(quantity))):x.quantity}:x).filter(x=>x.quantity>0)}
export function totals(cart:CartItem[],mode:Fulfillment,coupon:string){
 const subtotal=cart.reduce((s,i)=>s+i.unitPrice*i.quantity,0);
 const couponValid=coupon.trim().toUpperCase()===restaurant.coupon.code;
 const discount=couponValid?Math.round(subtotal*restaurant.coupon.percent/100):0;
 const delivery=mode==='delivery'&&subtotal>0&&subtotal<restaurant.freeDeliveryMinimum?restaurant.deliveryFee:0;
 return {subtotal,discount,delivery,total:subtotal-discount+delivery,couponValid};
}
export function validateCustomer(c:Customer,mode:Fulfillment){
 const errors:Partial<Record<keyof Customer,string>>={};if(c.name.trim().length<2)errors.name='Informe seu nome.';if(!/^\d{10,11}$/.test(c.phone.replace(/\D/g,'')))errors.phone='Informe um telefone com DDD.';if(mode==='delivery'&&c.address.trim().length<8)errors.address='Informe rua, número e bairro.';return errors;
}
export function orderMessage(cart:CartItem[],mode:Fulfillment,coupon:string,c:Customer){
 const t=totals(cart,mode,coupon);return ['Olá, '+restaurant.name+'! Gostaria de fazer um pedido:',...cart.map(i=>`${i.quantity}× ${i.name}${i.details?' ('+i.details+')':''} — ${money(i.unitPrice*i.quantity)}`),'','Modalidade: '+(mode==='delivery'?'Entrega':'Retirada'),'Nome: '+c.name.trim(),'Telefone: '+c.phone.trim(),...(mode==='delivery'?['Endereço: '+c.address.trim()]:[]),'Subtotal: '+money(t.subtotal),'Desconto: '+money(t.discount)+(t.couponValid?' ('+restaurant.coupon.code+')':''),'Taxa de entrega: '+money(t.delivery),'Total: '+money(t.total),'Observações: '+(c.notes.trim()||'Nenhuma')].join('\n');
}
export function whatsappUrl(message:string,number=restaurant.whatsapp){return /^\d{10,15}$/.test(number)?'https://wa.me/'+number+'?text='+encodeURIComponent(message):null}
export function isOpen(now=new Date()){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:restaurant.timezone,weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);const get=(key:string)=>parts.find(p=>p.type===key)?.value??'';const day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(get('weekday'));const time=get('hour')+':'+get('minute');return restaurant.hours.some(h=>h.days.includes(day)&&time>=h.open&&time<h.close);
}
export function readCart(raw:string|null):CartItem[]{try{const x=JSON.parse(raw??'[]');return Array.isArray(x)?x.filter(i=>typeof i.id==='string'&&typeof i.name==='string'&&Number.isInteger(i.unitPrice)&&i.unitPrice>=0&&Number.isInteger(i.quantity)&&i.quantity>0&&i.quantity<=99):[]}catch{return []}}
