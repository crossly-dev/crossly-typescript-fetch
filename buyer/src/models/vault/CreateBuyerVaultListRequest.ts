import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerVaultListRequest {
  priceCents: number;
  expiresInDays?: number;
}

export function CreateBuyerVaultListRequestFromJSON(json: any): CreateBuyerVaultListRequest {
  return CreateBuyerVaultListRequestFromJSONTyped(json, false);
}

export function CreateBuyerVaultListRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultListRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'expiresInDays': !exists(json, 'expiresInDays') ? undefined : json['expiresInDays'],
  };
}

export function CreateBuyerVaultListRequestToJSON(value?: CreateBuyerVaultListRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'expiresInDays': value.expiresInDays,
  };
}

