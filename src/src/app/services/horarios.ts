import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({providedIn:'root'})
export class HorariosService {
 private http=inject(HttpClient);
 private base='/api_situ_demo/';
 get(ruta='listar.php') {return this.http.get<any>(this.base+'horarios/'+ruta,{withCredentials:true});}
 post(ruta:string, datos:object) {return this.http.post<any>(this.base+'horarios/'+ruta,datos,{withCredentials:true});}
 catalogo(ruta:string) {return this.http.get<any>(this.base+ruta,{withCredentials:true});}
}
