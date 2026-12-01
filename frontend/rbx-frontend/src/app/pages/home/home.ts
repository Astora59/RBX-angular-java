import { Component, ElementRef, HostListener, inject, OnInit, ViewChild } from '@angular/core';
import { Artist, ArtistService } from '../../services/artist-service';
import { RouterLink } from '@angular/router';
import { Dialog } from '@angular/cdk/dialog';
import { Modal } from '../../components/modal/modal';
import { AddModal } from '../../components/add-modal/add-modal';
@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  myData: Artist[] = [];

  @ViewChild('nav', { static: true }) navRef!: ElementRef<HTMLElement>;

  constructor(private artistService: ArtistService) {}

  ngOnInit(): void {
    this.artistService.getArtists().subscribe((data) => {
      this.myData = data;
    });
  }

  // Remplace la boucle "link.onmousemove" : appelé par chaque <a>
  onLinkMove(e: MouseEvent): void {
    const link = e.currentTarget as HTMLElement;
    const img = link.querySelector('img');
    if (!img) return;

    const rect = link.getBoundingClientRect();
    img.style.left = `${e.clientX - rect.left}px`;
    img.style.top = `${e.clientY - rect.top}px`;
  }

  // Remplace "window.onmousemove"
  @HostListener('window:mousemove', ['$event'])
  onWindowMove(e: MouseEvent): void {
    const nav = this.navRef.nativeElement;
    const percent = e.clientY / window.innerHeight;

    nav.animate(
      { transform: `translateY(${percent * nav.offsetHeight * -1}px)` },
      { fill: 'forwards', duration: 4000 }
    );
  }

  private dialog = inject(Dialog);
  protected openModal() {
    this.dialog.open(Modal);
  }

  protected openAddModal() {
  this.dialog.open(AddModal);
}
}