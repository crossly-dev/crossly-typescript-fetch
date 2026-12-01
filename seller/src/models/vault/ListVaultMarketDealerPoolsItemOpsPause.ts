import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketDealerPoolsItemOpsPause {
  at: string;
  reason?: string | null;
}

export function ListVaultMarketDealerPoolsItemOpsPauseFromJSON(json: any): ListVaultMarketDealerPoolsItemOpsPause {
  return ListVaultMarketDealerPoolsItemOpsPauseFromJSONTyped(json, false);
}

export function ListVaultMarketDealerPoolsItemOpsPauseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItemOpsPause {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function ListVaultMarketDealerPoolsItemOpsPauseToJSON(value?: ListVaultMarketDealerPoolsItemOpsPause | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'reason': value.reason,
  };
}

