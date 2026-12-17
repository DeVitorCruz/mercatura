import { Component, input, output, } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { CardAction, CardMeta } from '@mercatura/models';
import { DropdownItem } from '../dropdown/dropdown-item.interface';
import { NgClass } from '@angular/common';

@Component({
  selector: 'lib-data-card',
  imports: [NgClass, IconComponent, DropdownComponent],
  templateUrl: './data-card.component.html',
  styleUrl: './data-card.component.scss',
})
export class DataCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly image = input<string | null>(null);
  readonly badge = input<{ label: string; class: string; } | null>(null);
  readonly meta = input<CardMeta[]>([]);
  readonly actions = input<CardAction[]>([]);
    
  readonly cardAction = output<{ action: string; }>();

  get dropdownItems(): DropdownItem[] {
    return this.actions().map(a => ({
      id: a.id, label: a.label,
      icon: a.icon, danger: a.danger,
    }));
  }

  onAction(item: DropdownItem): void {
    this.cardAction.emit({ action: item.id });
  }
}
