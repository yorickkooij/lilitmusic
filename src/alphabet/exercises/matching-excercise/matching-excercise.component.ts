import { CommonModule } from '@angular/common';
import { OnInit, Component, EventEmitter, Input, Output } from '@angular/core';
import { Letter, armenianAlphabet } from 'src/alphabet/alphabet.model';
import { Word } from 'src/alphabet/wordlist.model';

@Component({
  selector: 'app-matching-excercise',
  templateUrl: './matching-excercise.component.html',
  styleUrls: ['./matching-excercise.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class MatchingExcerciseComponent implements OnInit{

  @Input() questions: (Letter | Word)[];
  @Input() matchCapitals = false;
  @Output() exerciseFinished = new EventEmitter();
  public clickedQuestion: Letter | Word | null;
  public clickedAnswer: Letter | Word | null;
  public questionShuffle: number[] = [];
  public answerShuffle: number[] = [];
  public finished: (Letter | Word)[] = [];
  public succesMessage = '';

  ngOnInit(): void {
    this.questionShuffle = this.shuffledNumbers(this.questions.length);
    this.answerShuffle = this.shuffledNumbers(this.questions.length);
  }
  private shuffledNumbers(size: number) {
    const indices: number[] = [];
    for (let i = 0; i < size; i++) {
      indices.push(i);
    }
    return indices.sort(() => Math.random() - 0.5);
  }

  public questionPart(q: Letter | Word) {
    if ('lowercase' in q) {
      return this.matchCapitals ? q.uppercase : q.lowercase;
    } else {
      return q.word;
    }
  }

  public answerPart(q: Letter | Word) {
    if ('lowercase' in q) {
      return this.matchCapitals ? q.uppercase : q.latin;
    } else {
      return this.wordToLatin(q.word);
    }
  }

  public onQuestionClicked(question: Letter | Word) {
    if(this.finished.includes(question)) { this.clickedQuestion = null; return; }
    this.clickedQuestion = this.clickedQuestion === question ? null : question;
    this.match();
  }
  public onAnswerClicked(question: Letter | Word) {
    if(this.finished.includes(question)) { this.clickedAnswer = null; return; }
    this.clickedAnswer = this.clickedAnswer === question ? null : question;
    this.match();
  }
  private match() {
    if(!this.clickedQuestion || !this.clickedAnswer) { return; }
    if(this.clickedQuestion === this.clickedAnswer) {
      this.finished.push(this.clickedQuestion);
      this.setSuccesMessage(this.clickedQuestion);
      if(this.isFinished()) {
        this.exerciseFinished.emit();
      }
    } else {
      this.succesMessage = '';
    }
    this.clickedQuestion = null;
    this.clickedAnswer = null;
  }

  private wordToLatin(word: string) {
    const letters: string[] = [];
    for (let i = 0; i < word.length; i++) {
      letters.push(word.charAt(i));
    }
    let result = '';
    letters.forEach(letter => {
      result += (armenianAlphabet.find(a => a.lowercase === letter || a.uppercase === letter)?.latin || '?');
    });
    return result;
  }

  setSuccesMessage(q: Letter | Word): void {
    if ('lowercase' in q) {
      this.succesMessage = `Gevonden: ${q.name}. Armeens: ${q.uppercase}/${q.lowercase}, Latijns: ${q.latin}. ${q.explanation??''}`;
    } else {
      this.succesMessage = `Gevonden: ${q.word}. In Latijn geschreven als ${this.wordToLatin(q.word)}. Betekenis: ${q.meaning}.`;
    }
  }

  private isFinished(): boolean {
    return this.finished.length === this.questions.length;
  }

}
