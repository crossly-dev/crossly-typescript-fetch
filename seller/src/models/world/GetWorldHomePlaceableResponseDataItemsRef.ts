import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHomePlaceableResponseDataItemsRef {
  kind: GetWorldHomePlaceableResponseDataItemsRefKindEnum;
  id: string;
}

export enum GetWorldHomePlaceableResponseDataItemsRefKindEnum {
  Vault = 'vault',
  Token = 'token',
  Inventory = 'inventory',
  Portal = 'portal',
  Purchase = 'purchase',
  Nft = 'nft',
  Portfolio = 'portfolio'
}

export function GetWorldHomePlaceableResponseDataItemsRefFromJSON(json: any): GetWorldHomePlaceableResponseDataItemsRef {
  return GetWorldHomePlaceableResponseDataItemsRefFromJSONTyped(json, false);
}

export function GetWorldHomePlaceableResponseDataItemsRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponseDataItemsRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function GetWorldHomePlaceableResponseDataItemsRefToJSON(value?: GetWorldHomePlaceableResponseDataItemsRef | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
  };
}

