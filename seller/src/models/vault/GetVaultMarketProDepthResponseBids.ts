import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProDepthResponseBids {
  priceCents: number;
  units: number;
}

export function GetVaultMarketProDepthResponseBidsFromJSON(json: any): GetVaultMarketProDepthResponseBids {
  return GetVaultMarketProDepthResponseBidsFromJSONTyped(json, false);
}

export function GetVaultMarketProDepthResponseBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProDepthResponseBids {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceCents': json['priceCents'],
    'units': json['units'],
  };
}

export function GetVaultMarketProDepthResponseBidsToJSON(value?: GetVaultMarketProDepthResponseBids | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceCents': value.priceCents,
    'units': value.units,
  };
}

