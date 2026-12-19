import {describe,it,expect} from 'vitest';
import {addCart,setQuantity,totals,buildBurger,initialBuilder,orderMessage,validateCustomer,whatsappUrl,readCart,isOpen} from './domain';
const item={id:'a',name:'Smash',unitPrice:3000};const customer={name:'Pessoa Demo',phone:'11999999999',address:'Rua Exemplo, 10, Bairro',notes:'Sem cebola'};
describe('carrinho',()=>{it('soma quantidades sem duplicar',()=>expect(addCart(addCart([],item),item,2)).toEqual([{...item,quantity:3}]));it('remove ao chegar a zero',()=>expect(setQuantity(addCart([],item),'a',0)).toEqual([]));it('limita quantidade',()=>expect(addCart([],item,100)[0].quantity).toBe(99));it('lê storage com segurança',()=>{expect(readCart('invalido')).toEqual([]);expect(readCart(JSON.stringify(addCart([],item)))).toHaveLength(1)});it('calcula entrega e cupom em centavos',()=>expect(totals(addCart([],item,2),'delivery','brasa10')).toEqual({subtotal:6000,discount:600,delivery:700,total:6100,couponValid:true}));it('entrega gratuita e retirada',()=>{expect(totals(addCart([],item,3),'delivery','').delivery).toBe(0);expect(totals(addCart([],item),'pickup','').delivery).toBe(0)});it('cupom inválido',()=>expect(totals(addCart([],item),'delivery','erro').discount).toBe(0))});
describe('montador',()=>{it('calcula base',()=>expect(buildBurger(initialBuilder).unitPrice).toBe(2300));it('calcula extras e identifica composição',()=>{const burger=buildBurger({...initialBuilder,meat:'double',extras:['bacon','pickles']});expect(burger.unitPrice).toBe(4100);expect(burger.details).toContain('Bacon');expect(burger.id).not.toBe(buildBurger(initialBuilder).id)})});
describe('pedido',()=>{it('exige endereço apenas na entrega',()=>{expect(validateCustomer({...customer,address:''},'delivery').address).toBeTruthy();expect(validateCustomer({...customer,address:''},'pickup')).toEqual({})});it('valida telefone e nome',()=>expect(Object.keys(validateCustomer({...customer,name:'',phone:'1'},'pickup'))).toEqual(['name','phone']));it('gera mensagem completa e preserva observações',()=>{const text=orderMessage(addCart([],item),'delivery','BRASA10',customer);expect(text).toContain('1× Smash');expect(text).toContain(customer.address);expect(text).toContain(customer.notes);expect(text).toContain('BRASA10');expect(text).toContain('Total:')});it('não gera link com número vazio',()=>{expect(whatsappUrl('olá','')).toBeNull();expect(whatsappUrl('olá','5511999999999')).toBe('https://wa.me/5511999999999?text=ol%C3%A1')});it('horário considera timezone',()=>{expect(isOpen(new Date('2026-12-18T22:30:00Z'))).toBe(true);expect(isOpen(new Date('2026-12-18T10:00:00Z'))).toBe(false)})});

import {products,restaurant} from './config';
describe('vitrine configurável',()=>{
 it('todos os itens de demonstração possuem fotos WebP distintas',()=>{
  expect(products.every(p=>p.image?.endsWith('.webp'))).toBe(true);
  expect(new Set(products.map(p=>p.image)).size).toBe(products.length);
  expect(products.some(p=>p.image===restaurant.builderImage)).toBe(true);
 });
 it('usa o nome centralizado no burger personalizado',()=>expect(buildBurger(initialBuilder).name).toBe('Meu '+restaurant.name));
 it('retirada omite endereço e link codifica integralmente o resumo',()=>{
  const text=orderMessage(addCart([],item),'pickup','inválido',customer);
  expect(text).toContain('Modalidade: Retirada');
  expect(text).not.toContain(customer.address);
  expect(text).not.toContain(restaurant.coupon.code);
  const url=whatsappUrl(text,'5511999999999');
  expect(new URL(url!).searchParams.get('text')).toBe(text);
 });
});
