import {Component } from '@angular/core';
import { armenianAlphabet } from './alphabet.model';
import { MatchingExcerciseComponent } from './exercises/matching-excercise/matching-excercise.component';
import { themes } from './wordlist.model';

@Component({
  selector: 'app-alphabet-page',
  templateUrl: './alphabet-page.component.html',
  styleUrls: ['./alphabet-page.component.css'],
  imports: [MatchingExcerciseComponent],
  standalone: true
})
export class AlphabetPageComponent {
  public alphabet = armenianAlphabet;
  public excerciseLetters = this.randomLetters(5);
  //[this.alphabet[0], this.alphabet[1], this.alphabet[2], this.alphabet[3], this.alphabet[4]]
  public exerciseWords = themes.find(list => list.theme === 'Colors')?.list ?? this.excerciseLetters;

  private randomLetters(n: number) {
    const shuffled = Array.from(armenianAlphabet).sort(() => 0.5 - Math.random());
    return shuffled.slice(0, n);
  }
}
