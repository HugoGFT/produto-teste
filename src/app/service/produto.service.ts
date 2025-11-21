import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto, CreateProduct, UpdateProduct } from '../model/produto.model';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  private apiUrl = 'https://localhost:5001/api/Produtos';

  constructor(private http: HttpClient) {}

  getProduto(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }

  async addProduto(produto: CreateProduct){
    const ret = await this.http.post<Produto>(this.apiUrl, produto);
    return ret.toPromise();
  }

  getProdutoById(id: string): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`);
  }

  async updateProduto(
    editingIndex: string,
    updatedProduto: UpdateProduct
  ){
    const ret = await this.http.put<Produto>(
      `${this.apiUrl}/${editingIndex}`,
      updatedProduto
    );
    return ret.toPromise();
  }

  deleteProduto(index: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${index}`);
  }
}
