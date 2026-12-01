import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectionInsightResponseHoldersDistribution,
  GetWeb3CollectionInsightResponseHoldersDistributionFromJSON,
  GetWeb3CollectionInsightResponseHoldersDistributionFromJSONTyped,
  GetWeb3CollectionInsightResponseHoldersDistributionToJSON,
} from './GetWeb3CollectionInsightResponseHoldersDistribution.ts';
import {
  GetWeb3CollectionInsightResponseHoldersTop,
  GetWeb3CollectionInsightResponseHoldersTopFromJSON,
  GetWeb3CollectionInsightResponseHoldersTopFromJSONTyped,
  GetWeb3CollectionInsightResponseHoldersTopToJSON,
} from './GetWeb3CollectionInsightResponseHoldersTop.ts';

/**
 * EVM: top wallets and how holdings spread (migration 0466); null on Solana or before a refresh.
 */
export interface GetWeb3CollectionInsightResponseHolders {
  owners: number;
  /**
   * The 25 wallets holding the most tokens.
   */
  top: Array<GetWeb3CollectionInsightResponseHoldersTop>;
  /**
   * How many wallets hold 1, 2–3, 4–10, 11–50 and 51+ tokens.
   */
  distribution: Array<GetWeb3CollectionInsightResponseHoldersDistribution>;
}

export function GetWeb3CollectionInsightResponseHoldersFromJSON(json: any): GetWeb3CollectionInsightResponseHolders {
  return GetWeb3CollectionInsightResponseHoldersFromJSONTyped(json, false);
}

export function GetWeb3CollectionInsightResponseHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseHolders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'owners': json['owners'],
    'top': ((json['top'] as Array<any>).map(GetWeb3CollectionInsightResponseHoldersTopFromJSON)),
    'distribution': ((json['distribution'] as Array<any>).map(GetWeb3CollectionInsightResponseHoldersDistributionFromJSON)),
  };
}

export function GetWeb3CollectionInsightResponseHoldersToJSON(value?: GetWeb3CollectionInsightResponseHolders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'owners': value.owners,
    'top': ((value.top as Array<any>).map(GetWeb3CollectionInsightResponseHoldersTopToJSON)),
    'distribution': ((value.distribution as Array<any>).map(GetWeb3CollectionInsightResponseHoldersDistributionToJSON)),
  };
}

