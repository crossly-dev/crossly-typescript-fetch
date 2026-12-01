import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketDealerPoolsItemRecycle {
  recycledCents: number;
  pendingCents: number;
  problems: number;
}

export function ListVaultMarketDealerPoolsItemRecycleFromJSON(json: any): ListVaultMarketDealerPoolsItemRecycle {
  return ListVaultMarketDealerPoolsItemRecycleFromJSONTyped(json, false);
}

export function ListVaultMarketDealerPoolsItemRecycleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItemRecycle {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recycledCents': json['recycledCents'],
    'pendingCents': json['pendingCents'],
    'problems': json['problems'],
  };
}

export function ListVaultMarketDealerPoolsItemRecycleToJSON(value?: ListVaultMarketDealerPoolsItemRecycle | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recycledCents': value.recycledCents,
    'pendingCents': value.pendingCents,
    'problems': value.problems,
  };
}

