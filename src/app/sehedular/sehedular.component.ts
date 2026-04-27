import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RecurrenceService } from '../recurrence.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sehedular',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './sehedular.component.html',
  styleUrl: './sehedular.component.css'
})
export class SehedularComponent {
   
form!: FormGroup;          
  slots: any[] = [];         

  days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  constructor(private fb: FormBuilder, private api: RecurrenceService) {}   // ✅ inject here

  ngOnInit() {
    this.form = this.fb.group({
      startTime: ['11:00'],
      endTime: ['11:30'],
      duration: ['30'],

      type: ['daily'],
      interval: [1],
      dailyOption: ['everyDay'],

      weekdays: [[]],

      startDate: [''],
      endDate: [''],
      endType: ['endBy']
    });
  }

  toggleDay(day: number, event: any) {
    const days = this.form.value.weekdays || [];

    if (event.target.checked) {
      days.push(day);
    } else {
      const index = days.indexOf(day);
      if (index > -1) days.splice(index, 1);
    }

    this.form.patchValue({ weekdays: days });
  }

  generate() {
     this.api.generateSlots(this.form.value).subscribe((res: any) => {
      this.slots = res;
   });
  }

  cancel() {
    this.form.reset();
  }

  remove() {
    this.slots = [];
  }
}
