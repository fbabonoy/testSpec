
import { gql } from 'apollo-angular';


export const GET_POKEMON_LIST = gql`
  query Query($pokemonV2PokemonLimit2: Int, $pokemonV2PokemonOffset2: Int) {
  pokemon_v2_pokemon(limit: $pokemonV2PokemonLimit2, offset: $pokemonV2PokemonOffset2) {
    name
  }
}

`;
