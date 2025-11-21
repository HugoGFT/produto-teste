import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { Produto } from '../../model/produto.model';
import { ProdutoService } from '../../service/produto.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
//import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, FormsModule, CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  produtos: Produto[] = [];
  novoProduto: Produto = {
    id: '',
    nome: '',
    descricao: '',
    preco: 0,
    estoque: 0,
    categoria: '',
    dataCriacao: '',
    dataAtualizacao: '',
    IsActive: false,
  };
  editingIndex: number | null = null;
  loading: boolean = false;

  constructor(
    private produtoService: ProdutoService
  )
  {}

  ngOnInit(): void {
    this.loadProduto();
  }

  loadProduto(): void {
    this.loading = true;

    this.produtoService.getProduto().subscribe({
      next: (products) => {
        this.produtos = products;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
      },
    });
  }

  editProduto(index: string): void {
   this.produtoService.getProdutoById(index).subscribe({
     next: (products) => {
       this.loadProduto();
       this.loading = false;
     },
     error: (error) => {
       this.loading = false;
     },
   });
  }

  deleteProduto(index: string): void {
    this.produtoService.deleteProduto(index).subscribe({
      next: (products) => {
        this.loadProduto();
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
      },
    });
  }
}
