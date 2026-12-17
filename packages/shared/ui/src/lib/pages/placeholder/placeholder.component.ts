import { Component, inject, input } from '@angular/core';
import { IconComponent } from '../../icon/icon.component';
import { SvgIcon } from '@mercatura/models';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'lib-placeholder',
  imports: [IconComponent],
  templateUrl: './placeholder.component.html',
  styleUrl: './placeholder.component.scss',
})
export class PlaceholderComponent {
  private readonly route = inject(ActivatedRoute);
  
  readonly svgIcon = input<SvgIcon>();
  readonly TITLE: string = 
    this.route.snapshot.data['title'] ?? 'Coming Soon';
  readonly PARAGRAPH: string = 
    this.route.snapshot.data['paragraph'] ?? 'This page is under construction.';
  readonly SGV_ICON: SvgIcon | undefined =
    this.route.snapshot.data['svgIcon'];
}
