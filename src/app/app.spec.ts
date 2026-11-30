import { TestBed } from '@angular/core/testing';
import { App, Produto } from './app';
 
describe('Produto', () => {
  it('deve criar um produto com as 6 propriedades', () => {
    const p = new Produto(1, 'Teclado', 250, 'Periféricos', 'KeyTech', 8);
    expect(p.Id).toBe(1);
    expect(p.Nome).toBe('Teclado');
    expect(p.Preco).toBe(250);
    expect(p.Categoria).toBe('Periféricos');
    expect(p.Fornecedor).toBe('KeyTech');
    expect(p.Quantidade).toBe(8);
  });
 
  it('deve calcular o faturamento (preço x quantidade)', () => {
    const p = new Produto(1, 'Teclado', 250, 'Periféricos', 'KeyTech', 8);
    expect(p.faturamento()).toBe(2000);
  });
 
  it('deve recusar nome vazio', () => {
    const p = new Produto(1, 'Teclado', 250, 'Periféricos', 'KeyTech', 8);
    expect(() => (p.Nome = '   ')).toThrow();
  });
 
  it('deve recusar preço negativo', () => {
    const p = new Produto(1, 'Teclado', 250, 'Periféricos', 'KeyTech', 8);
    expect(() => (p.Preco = -5)).toThrow();
  });
 
  it('deve recusar quantidade negativa', () => {
    const p = new Produto(1, 'Teclado', 250, 'Periféricos', 'KeyTech', 8);
    expect(() => (p.Quantidade = -1)).toThrow();
  });
 
  it('deve aceitar valores válidos nos setters', () => {
    const p = new Produto(1, 'Teclado', 250, 'Periféricos', 'KeyTech', 8);
    p.Nome = 'Mouse';
    p.Preco = 100;
    p.Quantidade = 3;
    expect(p.Nome).toBe('Mouse');
    expect(p.faturamento()).toBe(300);
  });
});
 
describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });
 
  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
 
  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Gestão de Estoque');
  });
 
  it('deve mostrar o login quando não há token', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.caixa-login')).toBeTruthy();
    expect(compiled.querySelector('.caixa-crud')).toBeNull();
  });
});
 /* S */