import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import KeenSlider, { KeenSliderInstance, TrackDetails } from "keen-slider"

@Component({
    selector: 'app-bio-component',
    templateUrl: './bio.component.html',
    styleUrls: [
        '../../../../node_modules/keen-slider/keen-slider.min.css',
        './bio.component.scss'
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class BioComponent implements AfterViewInit, OnDestroy {
  @ViewChild("sliderRef") sliderRef: ElementRef<HTMLElement>
  slider: KeenSliderInstance;
  currentSlide: number = 0;
  dotHelper: Array<Number> = [];
  details: TrackDetails | undefined;
  images: string[] = [
    "../../../assets/img/Foto 1.jpg",
    "../../../assets/img/Foto 2.jpg",
    "../../../assets/img/Foto 3.jpg",
    "../../../assets/img/Foto 4.jpg",
    "../../../assets/img/Foto 5.jpg",
    "../../../assets/img/Foto 6.jpg",
  ];
  constructor(private cdRef: ChangeDetectorRef) {}

  scaleStyle(idx: any) {
    if (!this.details) return {}
    const slide = this.details.slides[idx]
    const scale_size = 0.7
    const scale = 1 - (scale_size - scale_size * slide.portion)
    return {
      transform: `scale(${scale})`,
      'transform-origin': 'center'
    }
  }
  ngAfterViewInit(): void {
    this.slider = new KeenSlider(this.sliderRef.nativeElement, {
      loop: true,
      initial: this.currentSlide,
        slideChanged: (s) => {
          this.currentSlide = s.track.details.rel
        },
      detailsChanged: (s) => {
        this.details = s.track.details
      }
    });
    this.dotHelper = [
      ...Array(this.images.length).keys(),
    ];
    this.cdRef.detectChanges();
  }
  ngOnDestroy(): void {
    if (this.slider) this.slider.destroy();
  }
}
