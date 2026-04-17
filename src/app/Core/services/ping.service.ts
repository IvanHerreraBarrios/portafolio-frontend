import { Injectable } from '@angular/core';
import {environment} from "../../../environments/environment";
import {HttpClient} from "@angular/common/http";
const {apiUrl} = environment;


@Injectable({
  providedIn: 'root',
})
export class PingService {
  private interval: any;



  constructor(private http: HttpClient) {}

  start(): void {
    // primer ping inmediato
    this.ping();

    // cada 14 minutos
    this.interval = setInterval(() => {
      this.ping();
    }, 14 * 60 * 1000);
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  private ping(): void {
    this.http.get(`${apiUrl}/ping`, { responseType: 'text' })
      .subscribe({
        next: () => console.log('💓 backend awake'),
        error: () => console.log('❌ ping failed')
      });
  }
}
