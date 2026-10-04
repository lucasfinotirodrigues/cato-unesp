import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Member {
  role: string;
  name: string;
  tag: string;
  photo?: string;
  participant?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  menuOpen = false;
  selectedMember: Member | null = null;

  readonly members: Member[] = [
    { role: 'Diretora', name: 'Isadora Martin', tag: 'direção', photo: 'assets/Isadora.jpg' },
    { role: 'Vice-diretora', name: 'Lívia Oliveira', tag: 'direção', photo: 'assets/Livia Oliveira.png' },
    { role: 'Secretária', name: 'Ana Julia Nambu', tag: 'secretaria', photo: 'assets/Ana Julia Nambu.jpg' },
    { role: 'Tesouraria', name: 'Sofia Saragossa', tag: 'finanças', photo: 'assets/Sofia Saragossa.jpg' },
    { role: 'Tesouraria', name: 'Láizza Costa', tag: 'finanças', photo: 'assets/Láizza Costa.jpg' },
    { role: 'Eventos', name: 'Helena Gomes', tag: 'eventos', photo: 'assets/Helena Gomes.jpg' },
    { role: 'Eventos', name: 'Yanina Lizeo', tag: 'eventos', photo: 'assets/Yanina.jpg' },
    { role: 'Sóciocultural', name: 'Eduardo Britto', tag: 'cultura', photo: 'assets/Eduardo Britto.jpg' },
    { role: 'Sóciocultural', name: 'Suzanna Corrêa', tag: 'cultura', photo: 'assets/Suzanna Corrêa.jpg' },
    { role: 'Gestão', name: 'Emmanuelle Zarpelão', tag: 'membro participante', photo: 'assets/Emmanuelle Zarpelão (membro participante).jpg', participant: true },
    { role: 'Gestão', name: 'Rebeca Skleim', tag: 'membro participante', participant: true , photo: 'assets/Rebeca Skleim (membro participante).jpg'},
  ];

  readonly events = [
    { number: '01', title: 'Ingressada — Recepção dos Calouros', text: 'Um momento de acolhimento para receber quem chegou, compartilhar caminhos e começar essa trajetória junto.', type: 'Acolhimento', tone: 'blue' },
    { number: '02', title: 'Abril Azul — Domingo da Família', text: 'Um domingo de encontro, cuidado e troca com as famílias, celebrando a diversidade e a inclusão.', type: 'Ação', tone: 'purple' },
    { number: '03', title: 'Oficina de currículo Lattes', text: 'Um encontro prático para trocar caminhos, dúvidas e estratégias para construir o currículo acadêmico.', type: 'Oficina', tone: 'blue' },
    { number: '04', title: 'CATO viaja', text: 'Presença no Simpósio de Terapia Ocupacional da USP de Ribeirão Preto, ampliando encontros e repertórios.', type: 'Vivência', tone: 'purple' },
    { number: '05', title: 'Terapia ocupacional no esporte', text: 'Uma conversa sobre os diferentes territórios de atuação da Terapia Ocupacional no universo esportivo.', type: 'Palestra', tone: 'dark' },
  ];

  closeMenu(): void { this.menuOpen = false; }

  openMember(member: Member): void {
    if (member.photo) this.selectedMember = member;
  }

  closeMember(): void { this.selectedMember = null; }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.closeMember(); }
}
