import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketNavResponseOptionsPositions {
  symbol: string;
  underlying: string;
  venue: GetVaultMarketNavResponseOptionsPositionsVenueEnum;
  qtyMilli: number;
  markCents?: number | null;
  valueCents?: number | null;
  unrealizedCents?: number | null;
}

export enum GetVaultMarketNavResponseOptionsPositionsVenueEnum {
  Self = 'self',
  Partner = 'partner'
}

export function GetVaultMarketNavResponseOptionsPositionsFromJSON(json: any): GetVaultMarketNavResponseOptionsPositions {
  return GetVaultMarketNavResponseOptionsPositionsFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseOptionsPositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseOptionsPositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'underlying': json['underlying'],
    'venue': json['venue'],
    'qtyMilli': json['qtyMilli'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'unrealizedCents': !exists(json, 'unrealizedCents') ? undefined : json['unrealizedCents'],
  };
}

export function GetVaultMarketNavResponseOptionsPositionsToJSON(value?: GetVaultMarketNavResponseOptionsPositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'underlying': value.underlying,
    'venue': value.venue,
    'qtyMilli': value.qtyMilli,
    'markCents': value.markCents,
    'valueCents': value.valueCents,
    'unrealizedCents': value.unrealizedCents,
  };
}

