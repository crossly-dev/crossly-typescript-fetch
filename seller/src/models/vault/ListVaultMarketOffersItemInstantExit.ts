import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOffersItemInstantExit {
  available: boolean;
  reason?: string | null;
  sellableUnitIds: Array<string>;
}

export function ListVaultMarketOffersItemInstantExitFromJSON(json: any): ListVaultMarketOffersItemInstantExit {
  return ListVaultMarketOffersItemInstantExitFromJSONTyped(json, false);
}

export function ListVaultMarketOffersItemInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOffersItemInstantExit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'sellableUnitIds': json['sellableUnitIds'],
  };
}

export function ListVaultMarketOffersItemInstantExitToJSON(value?: ListVaultMarketOffersItemInstantExit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'sellableUnitIds': value.sellableUnitIds,
  };
}

