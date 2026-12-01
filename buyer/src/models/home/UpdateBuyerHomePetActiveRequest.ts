import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerHomePetActiveRequest {
  kind: UpdateBuyerHomePetActiveRequestKindEnum;
}

export enum UpdateBuyerHomePetActiveRequestKindEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function UpdateBuyerHomePetActiveRequestFromJSON(json: any): UpdateBuyerHomePetActiveRequest {
  return UpdateBuyerHomePetActiveRequestFromJSONTyped(json, false);
}

export function UpdateBuyerHomePetActiveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomePetActiveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
  };
}

export function UpdateBuyerHomePetActiveRequestToJSON(value?: UpdateBuyerHomePetActiveRequest | null): any {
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

