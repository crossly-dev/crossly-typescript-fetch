import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionPracticeResponsePositions {
  contractId: string;
  symbol?: string | null;
  type?: GetVaultMarketOptionPracticeResponsePositionsTypeEnum;
  strikeCents?: number | null;
  expiryDay?: string | null;
  underlying?: string | null;
  qtyMilli: number;
  avgPriceCents: number;
  markCents?: number | null;
  valueCents: number;
  realizedCents: number;
  settledCents?: number | null;
}

export enum GetVaultMarketOptionPracticeResponsePositionsTypeEnum {
  Put = 'put',
  Call = 'call'
}

export function GetVaultMarketOptionPracticeResponsePositionsFromJSON(json: any): GetVaultMarketOptionPracticeResponsePositions {
  return GetVaultMarketOptionPracticeResponsePositionsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionPracticeResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPracticeResponsePositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'symbol': !exists(json, 'symbol') ? undefined : json['symbol'],
    'type': !exists(json, 'type') ? undefined : json['type'],
    'strikeCents': !exists(json, 'strikeCents') ? undefined : json['strikeCents'],
    'expiryDay': !exists(json, 'expiryDay') ? undefined : json['expiryDay'],
    'underlying': !exists(json, 'underlying') ? undefined : json['underlying'],
    'qtyMilli': json['qtyMilli'],
    'avgPriceCents': json['avgPriceCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'valueCents': json['valueCents'],
    'realizedCents': json['realizedCents'],
    'settledCents': !exists(json, 'settledCents') ? undefined : json['settledCents'],
  };
}

export function GetVaultMarketOptionPracticeResponsePositionsToJSON(value?: GetVaultMarketOptionPracticeResponsePositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'symbol': value.symbol,
    'type': value.type,
    'strikeCents': value.strikeCents,
    'expiryDay': value.expiryDay,
    'underlying': value.underlying,
    'qtyMilli': value.qtyMilli,
    'avgPriceCents': value.avgPriceCents,
    'markCents': value.markCents,
    'valueCents': value.valueCents,
    'realizedCents': value.realizedCents,
    'settledCents': value.settledCents,
  };
}

