import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldPetActiveResponseData {
  active?: UpdateWorldPetActiveResponseDataActiveEnum;
}

export enum UpdateWorldPetActiveResponseDataActiveEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function UpdateWorldPetActiveResponseDataFromJSON(json: any): UpdateWorldPetActiveResponseData {
  return UpdateWorldPetActiveResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldPetActiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPetActiveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateWorldPetActiveResponseDataToJSON(value?: UpdateWorldPetActiveResponseData | null): any {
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

