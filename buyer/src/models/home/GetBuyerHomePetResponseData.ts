import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerHomePetResponseDataPets,
  GetBuyerHomePetResponseDataPetsFromJSON,
  GetBuyerHomePetResponseDataPetsFromJSONTyped,
  GetBuyerHomePetResponseDataPetsToJSON,
} from './GetBuyerHomePetResponseDataPets.ts';

export interface GetBuyerHomePetResponseData {
  pets: Array<GetBuyerHomePetResponseDataPets>;
  active?: GetBuyerHomePetResponseDataActiveEnum;
}

export enum GetBuyerHomePetResponseDataActiveEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function GetBuyerHomePetResponseDataFromJSON(json: any): GetBuyerHomePetResponseData {
  return GetBuyerHomePetResponseDataFromJSONTyped(json, false);
}

export function GetBuyerHomePetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pets': ((json['pets'] as Array<any>).map(GetBuyerHomePetResponseDataPetsFromJSON)),
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function GetBuyerHomePetResponseDataToJSON(value?: GetBuyerHomePetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pets': ((value.pets as Array<any>).map(GetBuyerHomePetResponseDataPetsToJSON)),
    'active': value.active,
  };
}

