import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alert } from '../../services/alert';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Contact {
  
  form = {
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  };

  constructor(private alert: Alert) {}

  sendToWhatsApp() {
    // Validar campos
    if (!this.form.firstName || !this.form.lastName || !this.form.email || !this.form.message) {
      this.alert.show('Please fill out all the fields marked with (*) to continue.');
      return;
    }

    // Mostrar confirmación
    const previewMessage = `Do you want to send this message via WhatsApp?\n\nName: ${this.form.firstName} ${this.form.lastName}\nEmail: ${this.form.email}\nMessage: ${this.form.message}`;
    
    this.alert.confirm(
      previewMessage,
      () => this.confirmSend(), // Al confirmar
      () => {} // Al cancelar (opcional)
    );
  }

  confirmSend() {
    const phoneNumber = '15512789032'; 
    
    // Formatear mensaje para WhatsApp
    const text = `Hello, my name is ${this.form.firstName} ${this.form.lastName}.%0A%0AEmail: ${this.form.email}%0A%0AMessage: ${this.form.message}`;

    const url = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${text}&type=phone_number&app_absent=0`;
    
    // Abrir WhatsApp
    window.open(url, '_blank');
    
    // Limpiar formulario
    this.form = {
      firstName: '',
      lastName: '',
      email: '',
      message: ''
    };

    // Mostrar mensaje de éxito
    setTimeout(() => {
      this.alert.show('Message prepared for WhatsApp successfully!');
    }, 300);
  }
}