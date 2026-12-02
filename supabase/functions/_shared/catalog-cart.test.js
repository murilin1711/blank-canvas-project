import { test, expect } from 'bun:test';
import { validateCatalogCart, validateCheckoutOwner } from './catalog-cart';
const product = { id: 41, name: 'Boina Pralana Marrom Unissex', price: 142, school_slug: 'colegio-militar', is_active: true, sizes: ['54','55','56','57','58','59','60','61'], variations: [{ name:'Tamanho', options:['54','55','56','57','58','59','60','61'] }] };
const item = { productId:41, productName:product.name, price:142, size:'56', quantity:1 };
test('POC size U and two-cent forged product is rejected', () => {
 expect(() => validateCatalogCart([{...item, productName:'POC',size:'U',price:0.02}], [product])).toThrow();
});
test('one-cent and two-cent forged prices are rejected even for valid sizes', () => {
 for (const price of [0.01,0.02]) expect(() => validateCatalogCart([{...item,price}], [product])).toThrow();
});
test('catalog sets the product name and valid catalog price', () => {
 const validated = validateCatalogCart([{...item,productName:'POC'}], [product]);
 expect(validated[0].productName).toBe('Boina Pralana Marrom Unissex');
 expect(validated[0].price).toBe(142);
});
test('selected variation price overrides base and falls back when unset', () => {
 const varied = {...product, variations:[{name:'Tamanho',options:[{value:'56',price:150},{value:'57',price:null}]}]};
 expect(validateCatalogCart([{...item,price:150}], [varied])[0].price).toBe(150);
 expect(validateCatalogCart([{...item,size:'57'}], [varied])[0].price).toBe(142);
});
test('multiple named variations keep catalog price precedence', () => {
 const varied={...product,variations:[{name:'Tamanho',options:['56']},{name:'Cor',options:[{value:'Marrom',price:155}]}]};
 expect(validateCatalogCart([{...item,size:'56 | Cor: Marrom',price:155}],[varied])[0].price).toBe(155);
});
test('invalid quantities and inactive products are rejected', () => {
 for(const quantity of [0,-1,1.5]) expect(() => validateCatalogCart([{...item,quantity}], [product])).toThrow();
 expect(() => validateCatalogCart([item], [{...product,is_active:false}])).toThrow();
});
test('only the signed-in customer can create their payment', () => {
 expect(() => validateCheckoutOwner(undefined,'victim')).toThrow();
 expect(() => validateCheckoutOwner('attacker','victim')).toThrow();
 expect(() => validateCheckoutOwner('customer','customer')).not.toThrow();
});
