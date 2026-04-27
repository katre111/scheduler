import { Injectable } from '@angular/core';
import { RecurrenceRule } from './models/recurrence-rule';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RecurrenceService {

 constructor(private http: HttpClient) {}

  generateSlots(data: any) {
    return this.http.post('http://localhost:3000/generate', data);
  }

}
