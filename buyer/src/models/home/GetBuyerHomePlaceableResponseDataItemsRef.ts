import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerHomePlaceableResponseDataItemsRef {
  kind: GetBuyerHomePlaceableResponseDataItemsRefKindEnum;
  id: string;
}

export enum GetBuyerHomePlaceableResponseDataItemsRefKindEnum {
  Vault = 'vault',
  Token = 'token',
  Inventory = 'inventory',
  Portal = 'portal',
  Purchase = 'purchase',
  Nft = 'nft',
  Portfolio = 'portfolio'
}

export function GetBuyerHomePlaceableResponseDataItemsRefFromJSON(json: any): GetBuyerHomePlaceableResponseDataItemsRef {
  return GetBuyerHomePlaceableResponseDataItemsRefFromJSONTyped(json, false);
}

export function GetBuyerHomePlaceableResponseDataItemsRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponseDataItemsRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function GetBuyerHomePlaceableResponseDataItemsRefToJSON(value?: GetBuyerHomePlaceableResponseDataItemsRef | null): any {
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

