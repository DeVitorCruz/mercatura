import { Component, input, output, } from '@angular/core';
import { SearchFilter } from '@mercatura/models';
import { IconComponent } from '../icon/icon.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'lib-search-bar',
  imports: [IconComponent, FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
})
export class SearchBarComponent {
  readonly placeholder = input<string>('Search...');
  readonly filters = input<SearchFilter[]>([]);
  readonly search = output<string>();
  readonly filterChange = output<{ id: string; value: string | number; }>();

  searchTerm: string = '';

  onSearch(): void {
    this.search.emit(this.searchTerm);
  }

  onFilterChange(filterId: string, value: string | number): void {
    this.filterChange.emit({ id: filterId, value: value });
  }

  clear(): void {
    this.searchTerm = '';
    this.search.emit('');
  }
}
