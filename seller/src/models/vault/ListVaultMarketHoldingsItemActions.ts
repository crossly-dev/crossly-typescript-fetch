import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketHoldingsItemActions {
  canList: boolean;
  canUnlist: boolean;
  canWithdraw: boolean;
  canToggle: boolean;
}

export function ListVaultMarketHoldingsItemActionsFromJSON(json: any): ListVaultMarketHoldingsItemActions {
  return ListVaultMarketHoldingsItemActionsFromJSONTyped(json, false);
}

export function ListVaultMarketHoldingsItemActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingsItemActions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'canList': json['canList'],
    'canUnlist': json['canUnlist'],
    'canWithdraw': json['canWithdraw'],
    'canToggle': json['canToggle'],
  };
}

export function ListVaultMarketHoldingsItemActionsToJSON(value?: ListVaultMarketHoldingsItemActions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'canList': value.canList,
    'canUnlist': value.canUnlist,
    'canWithdraw': value.canWithdraw,
    'canToggle': value.canToggle,
  };
}

