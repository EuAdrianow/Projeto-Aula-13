import { TestBed } from '@angular/core/testing';
import { LancamentoModelTs } from './lancamento.model.ts';

describe('LancamentoModelTs', () => {
  let service: LancamentoModelTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LancamentoModelTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
