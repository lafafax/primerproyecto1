import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';
import { Producto } from '../../modelos/producto.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producto-detalle.component.html',
  styleUrls: ['./producto-detalle.component.css']
})
export class ProductoDetalleComponent implements OnInit {

  producto!: Producto;
  
  cargando = true;
  error = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private productService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.cargarProducto(parseInt(id));
    }
  }

  cargarProducto(id: number): void {
    this.productService.obtenerProductoPorId(id).subscribe({
      next: (res: any) => {
        this.producto = res;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudo cargar el producto.';
        this.cargando = false;
      }
    });
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: () => console.log('Producto agregado al carrito'),
      error: err => console.error(err)
    });
  }

agregarAFavoritos(producto: Producto): void {
  this.favoritoService.agregarFavorito(producto).subscribe({
    next: () => console.log('Producto agregado a favoritos'),
    error: (err: any) => console.error(err)
  });
}
  irACompra(): void {
    this.router.navigate(['/compra']);
  }



}
