import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendaEditorComponent } from './agenda-editor.component';

describe('AgendaEditorComponent', () => {
  let component: AgendaEditorComponent;
  let fixture: ComponentFixture<AgendaEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AgendaEditorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgendaEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
