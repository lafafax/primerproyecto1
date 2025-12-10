import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost/api_proyecto/public/users';
  constructor(private http: HttpClient) { }
   obtenerProductos(): Observable<any[]> {
      // No requiere autenticación.
      return this.http.get<any[]>(this.apiUrl);
    }
  
    // ============================================================
    // ACTUALIZAR PRODUCTO (solo admin)
    // PUT /products/:id
    // Como Angular no manda PUT con FormData correctamente,
    // se usa técnica _method=PUT que el backend interpreta.
    // ============================================================
   actualizarUsuario(id: number, formData: FormData): Observable<any> {
    formData.append("_method", "PUT");
  
    return this.http.post(`${this.apiUrl}/${id}`, formData, {
      headers: this.getAuthHeaders(false)
    });
  }
  
  
    // ============================================================
    // HEADERS DE AUTENTICACIÓN
    // Si json=true → se agrega Content-Type: application/json
    // Si json=false → se omite para enviar FormData
    // ============================================================
    private getAuthHeaders(json: boolean = true): HttpHeaders {
      const token = (typeof localStorage !== 'undefined')
        ? localStorage.getItem('token') || ''
        : '';
  
      // Siempre enviamos el token.
      const headers: any = { Authorization: `Bearer ${token}` };
  
      // Solo agregamos JSON cuando NO se envía FormData.
      if (json) {
        headers['Content-Type'] = 'application/json';
      }
  
      return new HttpHeaders(headers);
    }
  
  }
