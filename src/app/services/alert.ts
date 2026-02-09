import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Alert {
  
  private visibleSubject = new BehaviorSubject<boolean>(false);
  private messageSubject = new BehaviorSubject<string>('');
  private typeSubject = new BehaviorSubject<'alert' | 'confirm'>('alert');
  private confirmCallback?: () => void;
  private cancelCallback?: () => void;

  isVisible = this.visibleSubject.asObservable();
  currentMessage = this.messageSubject.asObservable();
  currentType = this.typeSubject.asObservable();

  show(message: string) {
    this.messageSubject.next(message);
    this.typeSubject.next('alert');
    this.visibleSubject.next(true);
  }

  confirm(message: string, onConfirm: () => void, onCancel?: () => void) {
    this.messageSubject.next(message);
    this.typeSubject.next('confirm');
    this.confirmCallback = onConfirm;
    this.cancelCallback = onCancel;
    this.visibleSubject.next(true);
  }

  close() {
    this.visibleSubject.next(false);
    this.confirmCallback = undefined;
    this.cancelCallback = undefined;
  }

  onConfirm() {
    if (this.confirmCallback) {
      this.confirmCallback();
    }
    this.close();
  }

  onCancel() {
    if (this.cancelCallback) {
      this.cancelCallback();
    }
    this.close();
  }
}