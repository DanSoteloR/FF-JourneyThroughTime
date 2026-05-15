import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss', '../../../assets/style/general.css']
})
export class AboutComponent implements OnInit {
  
  public audioTrack: any;
  public discButton: String = "../../assets/media/play.png";
  
  constructor() { }

  ngOnInit(): void {
    this.audioTrack = document.getElementById("disclaimer");
  }

  playAudio():void {
    if(this.audioTrack.paused){
      this.audioTrack.play();
      this.discButton = "../../assets/media/stop.png";
    } else {
      this.audioTrack.pause();
      this.discButton = "../../assets/media/play.png";
    }
  }

  audioEnded(): void {
    this.discButton = "../../assets/media/play.png";
  }

}
