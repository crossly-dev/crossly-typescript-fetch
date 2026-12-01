import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketDcmContractBookResponseBids {
  price: number;
  size: number;
}

export function GetVaultMarketDcmContractBookResponseBidsFromJSON(json: any): GetVaultMarketDcmContractBookResponseBids {
  return GetVaultMarketDcmContractBookResponseBidsFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractBookResponseBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractBookResponseBids {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'price': json['price'],
    'size': json['size'],
  };
}

export function GetVaultMarketDcmContractBookResponseBidsToJSON(value?: GetVaultMarketDcmContractBookResponseBids | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'price': value.price,
    'size': value.size,
  };
}

