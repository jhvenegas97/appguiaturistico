import { Component, Input, OnInit } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-customer-card',
  templateUrl: './customer-card.component.html',
  styleUrls: ['./customer-card.component.scss'],
})
export class CustomerCardComponent  implements OnInit {
  @Input() title!: string;
  @Input() description!: string;
  
  constructor() { }

  ngOnInit() {}

}
