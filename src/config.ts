export type Category='Smash'|'Acompanhamentos'|'Bebidas';
export type Product={id:string;name:string;category:Category;description:string;price:number;image?:string;ingredients:string[]};
export const restaurant={
 name:'BRASA', tagline:'Hamburgueria Premium',
 // Alterar estes dados para a marca autorizada e a URL de produção do cliente.
 siteUrl:'https://agonisingbasher.github.io/brasa-burger-premium/', socialImage:'images/hero.webp',
 description:'Smash burgers na chapa, acompanhamentos e bebidas. Explore o cardápio, monte seu burger e prepare seu pedido.',
 builderImage:'single.webp', demo:true, whatsapp:'', address:'Endereço a configurar', neighborhood:'Bairro e cidade a configurar',
 hours:[{days:[2,3,4,5],open:'18:00',close:'23:00',label:'Terça a sexta'},{days:[6,0],open:'17:00',close:'23:30',label:'Sábado e domingo'}],
 timezone:'America/Sao_Paulo', deliveryFee:700, freeDeliveryMinimum:9000, prepMinutes:'25–40 min', coupon:{code:'BRASA10',percent:10}, colors:{accent:'#ff7845',background:'#100e0c',text:'#f7eedc'},
};
export const products:Product[]=[
 {id:'original',name:restaurant.name+' Original',category:'Smash',description:'Smash de carne, cheddar cremoso, cebola caramelizada e molho da casa.',price:2990,image:'single.webp',ingredients:['Brioche','Smash bovino','Cheddar','Cebola caramelizada','Molho da casa']},
 {id:'double',name:'Duplo Fogo',category:'Smash',description:'Dois discos prensados, queijo derretido, picles e molho da casa.',price:3990,image:'hero.webp',ingredients:['Brioche','2 × smash bovino','Cheddar','Picles','Molho da casa']},
 {id:'cheese',name:'Cheese '+restaurant.name,category:'Smash',description:'Crosta, cheddar generoso e pão tostado na chapa.',price:3290,image:'cheese.webp',ingredients:['Brioche','Smash bovino','Cheddar extra','Molho da casa']},
 {id:'fries',name:'Fritas crocantes',category:'Acompanhamentos',description:'Batatas douradas com tempero da casa.',price:1490,image:'fries.webp',ingredients:['Batata','Sal','Tempero']},
 {id:'rings',name:'Onion rings',category:'Acompanhamentos',description:'Anéis de cebola empanados.',price:1690,image:'rings.webp',ingredients:['Cebola','Empanado']},
 {id:'soda',name:'Refrigerante',category:'Bebidas',description:'Lata de 350 ml.',price:690,image:'soda.webp',ingredients:['Refrigerante']},
 {id:'water',name:'Água mineral',category:'Bebidas',description:'Garrafa de 500 ml.',price:490,image:'water.webp',ingredients:['Água mineral']},
];
export const options={
 bread:[{id:'brioche',label:'Brioche',price:500},{id:'potato',label:'Pão de batata',price:600}],
 meat:[{id:'single',label:'Smash 100 g',price:1400},{id:'double',label:'Duplo smash',price:2300},{id:'veggie',label:'Disco vegetal',price:1700}],
 cheese:[{id:'cheddar',label:'Cheddar',price:400},{id:'mozzarella',label:'Muçarela',price:400},{id:'none',label:'Sem queijo',price:0}],
 extras:[{id:'bacon',label:'Bacon',price:650},{id:'onion',label:'Cebola caramelizada',price:350},{id:'pickles',label:'Picles',price:250},{id:'sauce',label:'Molho da casa',price:200}]
};
