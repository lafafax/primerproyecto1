import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../modelos/producto.model';
@Injectable({
  providedIn: 'root'
})
export class FavoritoService {

private apiUrl = 'http://localhost/api_proyecto/public/favorito';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = (typeof localStorage !== 'undefined')
      ? localStorage.getItem('token') || ''
      : '';

    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  agregarFavorito(producto: Producto): Observable<any> {
  const body = { id_producto: producto.id };
  return this.http.post(`${this.apiUrl}/agregar`, body, { headers: this.getAuthHeaders() });
}

eliminarFavorito(idProducto: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/eliminar/${idProducto}`, { headers: this.getAuthHeaders() });
}

obtenerFavoritos(): Observable<any> {
  return this.http.get(this.apiUrl, { headers: this.getAuthHeaders() });
}

vaciarFavoritos(): Observable<any> {
  return this.http.delete(`${this.apiUrl}/vaciar`, { headers: this.getAuthHeaders() });
}


}
