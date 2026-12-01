import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints {
  spot: number;
  pnlCents: number;
}

export function CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSON(json: any): CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints {
  return CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spot': json['spot'],
    'pnlCents': json['pnlCents'],
  };
}

export function CreateVaultMarketOptionQuoteResponseOneOf1PayoffPointsToJSON(value?: CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spot': value.spot,
    'pnlCents': value.pnlCents,
  };
}

