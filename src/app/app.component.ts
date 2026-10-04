import { Component, HostListener, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Member {
  role: string;
  name: string;
  tag: string;
  photo?: string;
  participant?: boolean;
}

interface GalleryEvent {
  number: string;
  title: string;
  text: string;
  type: string;
  tone: string;
  photos: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnDestroy {
  menuOpen = false;
  selectedMember: Member | null = null;
  selectedGallery: GalleryEvent | null = null;
  galleryIndex = 0;
  private galleryTimer?: ReturnType<typeof setInterval>;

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

  readonly events: GalleryEvent[] = [
    {
      number: '01', title: 'Ingressada — Recepção dos Calouros', text: 'Um momento de acolhimento para receber quem chegou, compartilhar caminhos e começar essa trajetória junto.', type: 'Acolhimento', tone: 'blue',
      photos: [
        'assets/1_Ingressada-20261004T143601Z-1-001/1_Ingressada/PHOTO-2026-02-23-17-09-31.jpg',
        'assets/1_Ingressada-20261004T143601Z-1-001/1_Ingressada/PHOTO-2026-02-23-17-09-32.jpg',
        'assets/1_Ingressada-20261004T143601Z-1-001/1_Ingressada/PHOTO-2026-02-23-17-09-38.jpg',
      ],
    },
    {
      number: '02', title: 'Abril Azul — Domingo da Família', text: 'Um domingo de encontro, cuidado e troca com as famílias, celebrando a diversidade e a inclusão.', type: 'Ação', tone: 'purple',
      photos: [
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /A57F35BC-9E66-4E60-BDEB-C9644684D37B.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /D15DCFE2-B0D5-4E45-8754-FBC2B823027B.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /IMG_4043.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /BBF4A791-184D-4FC8-9227-62E25F451E46.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /IMG_4005.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /IMG_4031.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /IMG_4034.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /IMG_4016.JPG',
        'assets/3_Abril Azul no Domingo da Família -20261004T143558Z-1-001/3_Abril Azul no Domingo da Família /76D57D22-7B4E-47E3-84D5-6716897A4C0B.JPG',
      ],
    },
    {
      number: '03', title: 'Oficina de currículo Lattes', text: 'Um encontro prático para trocar caminhos, dúvidas e estratégias para construir o currículo acadêmico.', type: 'Oficina', tone: 'blue',
      photos: [
        'assets/2_Oficina Currículo Lattes-20261004T143555Z-1-001/2_Oficina Currículo Lattes/8A50C10D-DD99-41B7-AFD1-A096ABB41E5B.JPG',
        'assets/2_Oficina Currículo Lattes-20261004T143555Z-1-001/2_Oficina Currículo Lattes/43E5D218-B888-4450-81B9-FBE43D533208.JPG',
        'assets/2_Oficina Currículo Lattes-20261004T143555Z-1-001/2_Oficina Currículo Lattes/426830C1-8BCB-4FFA-843A-F8FE74635864.JPG',
        'assets/2_Oficina Currículo Lattes-20261004T143555Z-1-001/2_Oficina Currículo Lattes/5BC7B7B3-2F75-4A3A-B4FA-B3E538160F68.JPG',
        'assets/2_Oficina Currículo Lattes-20261004T143555Z-1-001/2_Oficina Currículo Lattes/F850CAC1-3FB0-4C64-8C17-42C4EEBEE19B.JPG',
      ],
    },
    {
      number: '04', title: 'CATO viaja', text: 'Presença no Simpósio de Terapia Ocupacional da USP de Ribeirão Preto, ampliando encontros e repertórios.', type: 'Vivência', tone: 'purple',
      photos: [
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/7A4CE5D7-AF25-443F-8418-3C98A78F4479.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/22562B81-3202-4DEA-860F-9BE67D62A79E.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/00C574BD-9C2C-4B71-A8D5-D282E74CA6D3.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/1ED26021-DFF8-4F82-80A7-6F67D19358CF.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/2ED0E445-8EEC-4E81-9299-80D0518C080F.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/0DCDE3AB-1C6C-4678-A04B-2630BB24B2C2.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/455A7DD3-6D87-46DC-B5EB-6A6BC818398B.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/54D93F05-EE34-4C7D-BCF8-3F441EACCF3F.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/1F720B93-3D16-49A3-A8DF-58AC1A769CFF.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/018C45A6-91DE-4508-BB22-5262C82AFDF8.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/PHOTO-2026-06-16-17-25-00.jpg',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/PHOTO-2026-06-16-17-24-48.jpg',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/2D607E22-E5A0-4232-BB02-389B674C1FF0.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/42900E5D-3094-495C-A504-16A61A691C8B.JPG',
        'assets/5_Cato Viaja-20261004T143552Z-1-001/5_Cato Viaja/6EC68090-02ED-4E2C-A743-A2A3BDFAA091.JPG',
      ],
    },
    {
      number: '05', title: 'Terapia ocupacional no esporte', text: 'Uma conversa sobre os diferentes territórios de atuação da Terapia Ocupacional no universo esportivo.', type: 'Palestra', tone: 'dark',
      photos: ['assets/4_T.O no esporte-20261004T143604Z-1-001/4_T.O no esporte/IMG_5930.PNG'],
    },
  ];

  closeMenu(): void { this.menuOpen = false; }

  openMember(member: Member): void {
    if (member.photo) this.selectedMember = member;
  }

  closeMember(): void { this.selectedMember = null; }

  openGallery(event: GalleryEvent): void {
    this.closeMember();
    this.selectedGallery = event;
    this.galleryIndex = 0;
    this.startGalleryAutoplay();
  }

  closeGallery(): void {
    this.selectedGallery = null;
    this.stopGalleryAutoplay();
  }

  previousPhoto(): void {
    if (!this.selectedGallery) return;
    this.galleryIndex = (this.galleryIndex - 1 + this.selectedGallery.photos.length) % this.selectedGallery.photos.length;
    this.startGalleryAutoplay();
  }

  nextPhoto(): void {
    if (!this.selectedGallery) return;
    this.galleryIndex = (this.galleryIndex + 1) % this.selectedGallery.photos.length;
    this.startGalleryAutoplay();
  }

  selectPhoto(index: number): void {
    this.galleryIndex = index;
    this.startGalleryAutoplay();
  }

  private startGalleryAutoplay(): void {
    this.stopGalleryAutoplay();
    if (this.selectedGallery && this.selectedGallery.photos.length > 1) {
      this.galleryTimer = setInterval(() => this.nextPhoto(), 3000);
    }
  }

  private stopGalleryAutoplay(): void {
    if (this.galleryTimer) clearInterval(this.galleryTimer);
    this.galleryTimer = undefined;
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeGallery();
      this.closeMember();
    } else if (this.selectedGallery && event.key === 'ArrowLeft') {
      this.previousPhoto();
    } else if (this.selectedGallery && event.key === 'ArrowRight') {
      this.nextPhoto();
    }
  }

  ngOnDestroy(): void { this.stopGalleryAutoplay(); }
}
