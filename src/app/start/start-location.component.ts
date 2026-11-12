import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { RobotService } from '../core/robot/robot.service';
import { RocketService } from '../core/rocket.service';

@Component({
    selector: 'start-location',
    templateUrl: './start-location.component.html',
    styleUrls: ['./start-location.component.scss'],
    standalone: false
})
export class StartLocationComponent implements AfterViewInit {

  @ViewChild('startButton') startButton: ElementRef;

  private readonly introAudio = 'assets/audio/exxi/punktraketten-intro.mp3';
  private starting = false;

  constructor(
    private router: Router,
    private robotService: RobotService,
    private rocketService: RocketService,
  ) {}

  ngAfterViewInit(): void {
    if (this.startButton) {
      setTimeout(() => {
        this.startButton.nativeElement.focus();
        if (!this.starting) {
          void this.robotService.startTalking(this.introAudio);
        }
      }, 0);
    }
  }

  public start() {
    if (this.starting) {
      return;
    }

    this.starting = true;
    this.rocketService.launchRocket(0, () => {
      void this.router.navigateByUrl('/ovningar/rombasen').finally(() => {
        this.starting = false;
      });
    });
  }
}
