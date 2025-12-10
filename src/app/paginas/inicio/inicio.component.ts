import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';
import { Producto } from '../../modelos/producto.model';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  productos: Producto[] = [];
    cargando = true;
    error = '';
  
    constructor(
      private productService: ProductService,
      private carritoService: CarritoService,
      private favoritoService: FavoritoService,
      private router: Router
    ) {}
  
    ngOnInit(): void {
      this.cargarProductos();
    }
  
    cargarProductos(): void {
      this.productService.obtenerProductos().subscribe({
        next: (res: any) => {
          this.productos = res;
          this.cargando = false;
        },
        error: (err) => {
          console.error('Error al cargar productos:', err);
          this.error = 'No se pudieron cargar los productos.';
          this.cargando = false;
        }
      });
    }
  
    agregarAlCarrito(producto: Producto): void {
      this.carritoService.agregarAlCarrito(producto).subscribe({
        next: () => console.log('Producto agregado'),
        error: err => console.error(err)
      });
    }
  
  agregarAFavoritos(producto: Producto): void {
    this.favoritoService.agregarFavorito(producto).subscribe({
      next: () => console.log('Producto agregado a favoritos'),
      error: (err: any) => console.error(err)
    });
  }
  
  
  
  
  
    
  
    // 👉 Ir a la página de detalle
    verProducto(id: number): void {
      this.router.navigate(['/producto', id]);
    }

    get grupos() {
  const grupos = [];
  for (let i = 0; i < this.productos.length; i += 3) {
    grupos.push(this.productos.slice(i, i + 3));
  }
  return grupos;
}


}
