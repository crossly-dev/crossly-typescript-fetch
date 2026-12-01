import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataLayoutRef {
  kind: BuyerHomeResponseDataLayoutRefKindEnum;
  id: string;
}

export enum BuyerHomeResponseDataLayoutRefKindEnum {
  Vault = 'vault',
  Token = 'token',
  Inventory = 'inventory',
  Portal = 'portal',
  Purchase = 'purchase',
  Nft = 'nft',
  Portfolio = 'portfolio'
}

export function BuyerHomeResponseDataLayoutRefFromJSON(json: any): BuyerHomeResponseDataLayoutRef {
  return BuyerHomeResponseDataLayoutRefFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataLayoutRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataLayoutRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function BuyerHomeResponseDataLayoutRefToJSON(value?: BuyerHomeResponseDataLayoutRef | null): any {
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

