// src/app/services/display-list.service.ts
import { Injectable, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { GET_POKEMON_LIST } from './pokemon-list'; 

@Injectable({
  providedIn: 'root',
})
export class DisplayListService {
  private apollo = inject(Apollo);

  // Accept limit and offset as parameters
  getDisplayListData(limit: number, offset: number) {
    return this.apollo.watchQuery({
      // query: GET_POKEMON_LIST,
      // variables: {
      //   pokemonV2PokemonLimit2: limit,
      //   pokemonV2PokemonOffset2: offset,
      // },
    }).valueChanges;
  }
}
