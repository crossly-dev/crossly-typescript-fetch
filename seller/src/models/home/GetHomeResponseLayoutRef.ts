import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponseLayoutRef {
  kind: GetHomeResponseLayoutRefKindEnum;
  id: string;
}

export enum GetHomeResponseLayoutRefKindEnum {
  Vault = 'vault',
  Token = 'token',
  Inventory = 'inventory',
  Portal = 'portal',
  Purchase = 'purchase',
  Nft = 'nft',
  Portfolio = 'portfolio'
}

export function GetHomeResponseLayoutRefFromJSON(json: any): GetHomeResponseLayoutRef {
  return GetHomeResponseLayoutRefFromJSONTyped(json, false);
}

export function GetHomeResponseLayoutRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseLayoutRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function GetHomeResponseLayoutRefToJSON(value?: GetHomeResponseLayoutRef | null): any {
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

