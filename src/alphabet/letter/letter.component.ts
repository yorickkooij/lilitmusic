import { Component, Input } from '@angular/core';
import { Letter } from '../alphabet.model';

@Component({
  selector: 'app-letter',
  templateUrl: './letter.component.html',
  styleUrls: ['./letter.component.css'],
  standalone: true
})
export class LetterComponent {
  @Input() letter: Letter;
  progress: number = 0;

  onClick() {
    console.log('click');
    if (this.progress < 5) {
      this.progress++;
    }
  }
}
