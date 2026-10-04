import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  menuOpen = false;

  readonly members = [
    { role: 'Diretora', name: 'Isadora Martin', tag: 'direção' },
    { role: 'Vice-diretora', name: 'Lívia Oliveira', tag: 'direção' },
    { role: 'Secretária', name: 'Ana Julia Nambu', tag: 'secretaria' },
    { role: 'Tesouraria', name: 'Sofia Saragossa', tag: 'finanças' },
    { role: 'Tesouraria', name: 'Láizza Costa', tag: 'finanças' },
    { role: 'Gestão', name: 'Emmanuelle Zarpelão', tag: 'gestao' },
    { role: 'Gestão', name: 'Rebeca Skleim', tag: 'gestao' },
    { role: 'Eventos', name: 'Helena Gomes', tag: 'eventos' },
    { role: 'Eventos', name: 'Yanina Lizeo', tag: 'eventos' },
    { role: 'Sóciocultural', name: 'Eduardo Britto', tag: 'cultura' },
    { role: 'Sóciocultural', name: 'Suzanna Corrêa', tag: 'cultura' },
  ];

  readonly events = [
    { number: '01', title: 'Ingressada — Recepção dos Calouros', text: 'Um momento de acolhimento para receber quem chegou, compartilhar caminhos e começar essa trajetória junto.', type: 'Acolhimento', tone: 'blue' },
    { number: '02', title: 'Abril Azul — Domingo da Família', text: 'Um domingo de encontro, cuidado e troca com as famílias, celebrando a diversidade e a inclusão.', type: 'Ação', tone: 'purple' },
    { number: '03', title: 'Oficina de currículo Lattes', text: 'Um encontro prático para trocar caminhos, dúvidas e estratégias para construir o currículo acadêmico.', type: 'Oficina', tone: 'blue' },
    { number: '04', title: 'CATO viaja', text: 'Presença no Simpósio de Terapia Ocupacional da USP de Ribeirão Preto, ampliando encontros e repertórios.', type: 'Vivência', tone: 'purple' },
    { number: '05', title: 'Terapia ocupacional no esporte', text: 'Uma conversa sobre os diferentes territórios de atuação da Terapia Ocupacional no universo esportivo.', type: 'Palestra', tone: 'dark' },
  ];

  closeMenu(): void { this.menuOpen = false; }
}
