import { Component, computed, inject, output } from '@angular/core';
import { SearchBar } from '../../services/search-bar';
@Component({
  selector: 'app-search-overlay',
  imports: [],
  templateUrl: './search-overlay.html',
  styleUrl: './search-overlay.scss'
})
export class SearchOverlay {
  readonly searchBarService: SearchBar = inject(SearchBar);
  recentSearches = computed(() => this.searchBarService.recentSearches().slice(0, 5));
  hidePopover = output();

  performSearch = (searchTerm: string) => {
    this.searchBarService.search(searchTerm);
    // this.popover.hide(); // Ocultar después de realizar la búsqueda
    this.hidePopover.emit()
  };

  deleteRecentSearch = (searchTerm: string) => {
    this.searchBarService.deleteRecentSearch(searchTerm);
  }

  deleteAllSearchs = () => {
    this.searchBarService.deleteAllSearchs();
  }
}
