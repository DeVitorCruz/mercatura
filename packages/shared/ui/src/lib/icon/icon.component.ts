import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, effect, inject, input, InputSignal, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'lib-icon',
  imports: [],
  template: `
    <span class="bi-icon" 
        [style.width.px]="size()"
        [style.height.px]="size()"
        [innerHTML]="svg()">
    </span>
  `,
  styleUrl: './icon.component.scss',
})
export class IconComponent {
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  
  readonly name = input.required<string>();
  readonly size = input<number>(16);
  readonly svg = signal<SafeHtml>('');

  constructor() {
    effect(() => {
      const ICON_NAME: string = this.name();
      if (!this.isBrowser || !ICON_NAME) return;

      this.http.get(
        `/assets/icons/${ICON_NAME}.svg`,
        { responseType: 'text' }
      ).pipe(
        catchError(() => of(''))
      ).subscribe(svg => {
        this.svg.set(
          this.sanitizer.bypassSecurityTrustHtml(svg)
        )
      });
    });
  }
}
