import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecoverPage } from './recover.page';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

describe('RecoverPage', () => {
  let component: RecoverPage;
  let fixture: ComponentFixture<RecoverPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RecoverPage],
      imports: [ReactiveFormsModule, IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(RecoverPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the recover page', () => {
    expect(component).toBeTruthy();
  });
});
