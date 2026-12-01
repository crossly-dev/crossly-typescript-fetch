import { exists, mapValues } from '../../runtime.ts';
/**
 * Where a bid for it would go: the cheapest marked key that meets the target. Null = no price yet.
 */
export interface GetVaultMarketSetGoalResponsePiecesBid {
  bookKey: string;
  markCents: number;
  quality?: string | null;
}

export function GetVaultMarketSetGoalResponsePiecesBidFromJSON(json: any): GetVaultMarketSetGoalResponsePiecesBid {
  return GetVaultMarketSetGoalResponsePiecesBidFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalResponsePiecesBidFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponsePiecesBid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'markCents': json['markCents'],
    'quality': !exists(json, 'quality') ? undefined : json['quality'],
  };
}

export function GetVaultMarketSetGoalResponsePiecesBidToJSON(value?: GetVaultMarketSetGoalResponsePiecesBid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'quality': value.quality,
  };
}

