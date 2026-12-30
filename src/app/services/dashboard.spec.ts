import { TestBed } from '@angular/core/testing';
import { ApiComunicacao } from './dashboard';

describe('ApiComunicacao', () => {
  let service: ApiComunicacao;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiComunicacao);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
