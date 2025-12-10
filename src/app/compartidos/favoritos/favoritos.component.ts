import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritoService } from '../../servicios/favorito.service';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export class FavoritosComponent implements OnInit {

  favoritos: any[] = [];
  cargando = true;
  error = '';

  constructor(private favoritoService: FavoritoService) {}

  ngOnInit(): void {
    this.cargarFavoritos();
  }

  // =====================================================
  // Cargar todos los favoritos del usuario
  // =====================================================
  cargarFavoritos(): void {
    this.favoritoService.obtenerFavoritos().subscribe({
      next: (res) => {
        console.log('Favoritos cargados:', res);
        
        // Si tu backend responde { status:"success", data:[...] }
        this.favoritos = res.data || [];

        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudieron cargar los favoritos.';
        this.cargando = false;
      }
    });
  }

  // =====================================================
  // Eliminar un favorito por su id_producto
  // =====================================================
  eliminarFavorito(idProducto: number): void {
    this.favoritoService.eliminarFavorito(idProducto).subscribe({
      next: () => {
        console.log('Favorito eliminado');
        this.cargarFavoritos(); // Recargar lista
      },
      error: (err) => console.error(err)
    });
  }

  // =====================================================
  // Vaciar todos los favoritos del usuario
  // =====================================================
  vaciarFavoritos(): void {
    if (!confirm('¿Seguro que deseas vaciar todos los favoritos?')) return;

    this.favoritoService.vaciarFavoritos().subscribe({
      next: () => {
        console.log('Favoritos vaciados');
        this.favoritos = [];
      },
      error: (err: any) => console.error(err)
    });
  }

}
