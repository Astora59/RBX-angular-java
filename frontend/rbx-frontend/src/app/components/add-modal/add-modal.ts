import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';
import { ArtistService, NewArtist } from '../../services/artist-service';

@Component({
  selector: 'app-add-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './add-modal.html',
  styleUrl: './add-modal.scss',
})
export class AddModal {
  private fb = inject(FormBuilder);
  private artistService = inject(ArtistService);
  private dialogRef = inject(DialogRef);

  sending = false;
  error = '';

  form = this.fb.nonNullable.group({
    artist_name: ['', Validators.required],
    artist_genre: ['', Validators.required],
    artist_contact: ['', Validators.required],
    artist_thumbnail: ['', Validators.required],
    artist_vid: ['', Validators.required],
    artist_description: ['', Validators.required],
  });

  submit() {
    if (this.form.invalid) return;
    this.sending = true;
    this.artistService.postArtist(this.form.getRawValue() as NewArtist).subscribe({
      next: () => this.dialogRef.close(),
      error: () => {
        this.error = "Erreur lors de l'envoi";
        this.sending = false;
      },
    });
  }

    protected closeModal() {
    this.dialogRef?.close();
  }

}