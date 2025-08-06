import { NgClass } from '@angular/common';
import { Component, computed, effect, HostListener, inject, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { Popover, PopoverModule } from 'primeng/popover';
import { FormsModule } from '@angular/forms';
import { SearchBar } from './services/search-bar';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { SearchOverlay } from './components/search-overlay/search-overlay';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, PopoverModule, NgClass, FormsModule, DividerModule, InputGroupModule, InputGroupAddonModule,
    SearchOverlay,ProgressSpinnerModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('primeng-tailwind');

  readonly searchBarService: SearchBar = inject(SearchBar);
  overlayOpen = this.searchBarService.overlayOpen;
  searchValue = this.searchBarService.searchTerm;
  searchSubmitted = this.searchBarService.searchSubmitted;
  timeout: any;
  @ViewChild('op') popover!: Popover;

  constructor() {
    effect(() => {
      // Limpiamos el timeout anterior, si existe
      if (this.timeout) {
        clearTimeout(this.timeout);
      }

      // Solo ejecutamos el setTimeout si searchSubmitted es true
      if (this.searchSubmitted()) {
        this.timeout = setTimeout(() => {
          this.searchBarService.searchSubmitted.set(false);
        }, 4000);
      }
    });
  }



  // showOverlayOpen = computed(() => {
  //   return this.overlayOpen() && this.searchBarService.recentSearches().length > 0;
  // });

  showPopover(event: Event, inputElement: HTMLInputElement) {
    // this.overlayOpen.set(true);
    // Solo mostrar si hay búsquedas recientes
    if (this.searchBarService.recentSearches().length > 0) {
      this.popover.show(event, inputElement);
    }
    //  this.popover.show(event, inputElement);
  }

  // Método de búsqueda corregido
  search = (searchTerm: string, event?: Event, inputElement?: HTMLInputElement) => {
    if (!searchTerm) return;

    // Mostrar el popover si hay búsquedas recientes
    // if (this.recentSearches().length > 0 && event && inputElement) {
    //   this.popover.show(event, inputElement);
    // }
    this.popover.hide();

    this.searchBarService.search(searchTerm);
  };

  clearSearch = () => {
    this.searchBarService.clearSearch();
    this.popover.hide(); // Ocultar el popover al limpiar
  };



  performSearch = () => {
    // this.searchBarService.search(searchTerm);
    this.popover.hide(); // Ocultar después de realizar la búsqueda
  };


  hiddePopover = () => {
    this.popover.hide();
  }

}
