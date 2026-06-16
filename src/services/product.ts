import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StaticData {
  
  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  
  getAllPrds(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  
  getPrdByid(id: string | number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }


  deletePrdByid(pid: string | number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${pid}`);
  }


  filteredPrds(catName: string): Observable<any[]> {
    if (catName === 'all' || catName === '') {
      return this.http.get<any[]>(this.apiUrl);
    }
    return this.http.get<any[]>(`${this.apiUrl}?category=${catName}`);
  }

 
  createPrd(prd: any): Observable<any> {
    prd.quantity = 0;
    return this.http.post(this.apiUrl, prd);
  }

 
  editPrd(id: string | number, prdd: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, prdd);
  }

updateProductStock(id: number | string, updatedProduct: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/${id}`, updatedProduct);
}
}