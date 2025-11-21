import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Produto, CreateProduct } from '../../model/produto.model';
import { ProdutoService } from '../../service/produto-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-produto',
  standalone: true,
  imports: [HeaderComponent, FormsModule, CommonModule],
  templateUrl: './add-produto.component.html',
  styleUrl: './add-produto.component.css',
})
export class AddProdutoComponent implements OnInit {
  produtos: Produto[] = [];
  NovoProduto: CreateProduct = {
    nome: '',
    descricao: '',
    categoria: '',
    preco: 0,
    estoque: 0,
  };
  editingIndex: string | null = null;
  loading: boolean = false;
  constructor(
    private produtoService: ProdutoService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    // this.loadProdutos();
    this.NovoProduto = {
      nome: '',
      descricao: '',
      categoria: '',
      preco: 0,
      estoque: 0,
    };
  }

  loadProdutos(): void {
    //  this.produtos =  this.produtoService.getProduto();
  }

  addProdutoe(): void {
    this.produtoService.addProduto(this.NovoProduto);

    this.toastr.success('Produtoe Criado com Sucesso');
    this.router.navigate(['/']).then((navigated) => {
      if (!navigated) {
        this.toastr.error(
          'Não foi possivel criar um novo produtoe, tente novamente mais tarde'
        );
      }
    });
  }
}
