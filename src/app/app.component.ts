import {Component, OnDestroy, OnInit} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {PingService} from "./Core/services/ping.service";

@Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'portafolio-front';
  constructor(private pingService: PingService) {}

  ngOnInit(): void {
    this.pingService.start();
  }

  ngOnDestroy(): void {
    this.pingService.stop();
  }
}
