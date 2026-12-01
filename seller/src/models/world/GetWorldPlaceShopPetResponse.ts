import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceShopPetResponse {
  data?: GetWorldPlaceShopPetResponseDataEnum;
}

export enum GetWorldPlaceShopPetResponseDataEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function GetWorldPlaceShopPetResponseFromJSON(json: any): GetWorldPlaceShopPetResponse {
  return GetWorldPlaceShopPetResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceShopPetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceShopPetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : json['data'],
  };
}

export function GetWorldPlaceShopPetResponseToJSON(value?: GetWorldPlaceShopPetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': value.data,
  };
}

