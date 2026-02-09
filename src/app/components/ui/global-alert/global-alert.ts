import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Alert } from '../../../services/alert'; 

@Component({
  selector: 'app-global-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './global-alert.html', 
  styleUrls: ['./global-alert.scss'], 
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class GlobalAlert { 
  
  constructor(public alert: Alert) {}

}