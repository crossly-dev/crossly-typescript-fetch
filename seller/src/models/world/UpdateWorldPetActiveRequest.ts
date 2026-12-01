import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldPetActiveRequest {
  kind: UpdateWorldPetActiveRequestKindEnum;
}

export enum UpdateWorldPetActiveRequestKindEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function UpdateWorldPetActiveRequestFromJSON(json: any): UpdateWorldPetActiveRequest {
  return UpdateWorldPetActiveRequestFromJSONTyped(json, false);
}

export function UpdateWorldPetActiveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPetActiveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
  };
}

export function UpdateWorldPetActiveRequestToJSON(value?: UpdateWorldPetActiveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
  };
}

