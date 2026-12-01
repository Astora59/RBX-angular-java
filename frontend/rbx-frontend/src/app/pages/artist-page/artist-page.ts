import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Artist, ArtistService } from '../../services/artist-service';

@Component({
  selector: 'app-artist-page',
  imports: [RouterLink],
  templateUrl: './artist-page.html',
  styleUrl: './artist-page.scss',
})
export class ArtistPage implements OnInit, OnDestroy {
  artist?: Artist;
  notFound = false;

  private ytPlayer: any;
  private videoId = '';
  private startTime = 0;

  constructor(
    private route: ActivatedRoute,
    private artistService: ArtistService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('artist_id');
    if (!id) {
      this.notFound = true;
      return;
    }

    this.artistService.getArtists().subscribe({
      next: (artists) => {
        this.artist = artists.find((a) => a.artist_id === id);
        this.notFound = !this.artist;

        console.log('artist_vid :', this.artist?.artist_vid);

        const video = this.parseYoutube(this.artist?.artist_vid ?? '');
        if (video) {
          this.videoId = video.id;
          this.startTime = video.start;
          // on attend que Angular ait affiché la div #yt-player
          setTimeout(() => this.initPlayer());
        }
      },
      error: () => (this.notFound = true),
    });
  }

  ngOnDestroy(): void {
    this.ytPlayer?.destroy?.();
  }

  // Accepte une URL YouTube (watch?v=, youtu.be, embed) ou directement l'ID
  private parseYoutube(value: string): { id: string; start: number } | null {
    if (!value) return null;

    // cas 1 : c'est juste l'ID (11 caractères)
    if (/^[\w-]{11}$/.test(value.trim())) {
      return { id: value.trim(), start: 0 };
    }

    // cas 2 : c'est une URL
    try {
      const url = new URL(value.trim());
      let id = url.searchParams.get('v');

      if (!id && url.hostname.includes('youtu.be')) {
        id = url.pathname.slice(1);
      }
      if (!id && url.pathname.startsWith('/embed/')) {
        id = url.pathname.split('/')[2];
      }
      if (!id) return null;

      const t = url.searchParams.get('t') ?? url.searchParams.get('start') ?? '0';
      return { id, start: parseInt(t, 10) || 0 };
    } catch {
      return null;
    }
  }

  private loadYouTubeApi(): Promise<void> {
    return new Promise((resolve) => {
      const w = window as any;
      if (w.YT?.Player) {
        resolve();
        return;
      }
      w.onYouTubeIframeAPIReady = () => resolve();
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    });
  }

  private async initPlayer() {
    await this.loadYouTubeApi();
    this.ytPlayer = new (window as any).YT.Player('yt-player', {
      width: 1,
      height: 1,
      videoId: this.videoId,
      playerVars: { start: this.startTime },
      events: {
        onError: (e: any) => console.error('Erreur YouTube :', e.data),
      },
    });
  }

  play()  { this.ytPlayer?.playVideo(); }
  pause() { this.ytPlayer?.pauseVideo(); }
  stop()  {
    this.ytPlayer?.seekTo(this.startTime, true);
    this.ytPlayer?.pauseVideo();
  }
}