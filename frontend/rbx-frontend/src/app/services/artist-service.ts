import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Artist {
  artist_id: string;
  artist_name: string;
  artist_genre: string;
  artist_contact: string;
  artist_thumbnail: string;
  artist_vid: string;
  artist_description: string;
  artist_status: string;
}

@Injectable({
  providedIn: 'root',
})
export class ArtistService {
  private apiUrl = 'http://localhost:8080/artists';
  constructor(private http: HttpClient) {}


  getArtists() {
    return this.http.get<Artist[]>(this.apiUrl);
  }
  
}
