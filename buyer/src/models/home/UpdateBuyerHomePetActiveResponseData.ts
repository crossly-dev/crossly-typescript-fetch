import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerHomePetActiveResponseData {
  active?: UpdateBuyerHomePetActiveResponseDataActiveEnum;
}

export enum UpdateBuyerHomePetActiveResponseDataActiveEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function UpdateBuyerHomePetActiveResponseDataFromJSON(json: any): UpdateBuyerHomePetActiveResponseData {
  return UpdateBuyerHomePetActiveResponseDataFromJSONTyped(json, false);
}

export function UpdateBuyerHomePetActiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomePetActiveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateBuyerHomePetActiveResponseDataToJSON(value?: UpdateBuyerHomePetActiveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'active': value.active,
  };
}

