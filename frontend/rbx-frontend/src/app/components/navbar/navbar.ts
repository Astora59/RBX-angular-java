import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ArtistService } from '../../services/artist-service';

@Component({
  selector: 'app-navbar',
  imports: [AsyncPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private artistService = inject(ArtistService);

  artists$ = this.artistService.getArtists();
}