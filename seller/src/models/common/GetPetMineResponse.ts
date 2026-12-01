import { exists, mapValues } from '../../runtime.ts';
import {
  GetPetMineResponsePets,
  GetPetMineResponsePetsFromJSON,
  GetPetMineResponsePetsFromJSONTyped,
  GetPetMineResponsePetsToJSON,
} from './GetPetMineResponsePets.ts';

export interface GetPetMineResponse {
  pets: Array<GetPetMineResponsePets>;
  active?: GetPetMineResponseActiveEnum;
  /**
   * The pet greeting visitors at your shop door, if you have a shop.
   */
  shopPet?: GetPetMineResponseShopPetEnum;
  hasShop: boolean;
}

export enum GetPetMineResponseActiveEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}/**
*/
export enum GetPetMineResponseShopPetEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function GetPetMineResponseFromJSON(json: any): GetPetMineResponse {
  return GetPetMineResponseFromJSONTyped(json, false);
}

export function GetPetMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPetMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pets': ((json['pets'] as Array<any>).map(GetPetMineResponsePetsFromJSON)),
    'active': !exists(json, 'active') ? undefined : json['active'],
    'shopPet': !exists(json, 'shopPet') ? undefined : json['shopPet'],
    'hasShop': json['hasShop'],
  };
}

export function GetPetMineResponseToJSON(value?: GetPetMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pets': ((value.pets as Array<any>).map(GetPetMineResponsePetsToJSON)),
    'active': value.active,
    'shopPet': value.shopPet,
    'hasShop': value.hasShop,
  };
}

