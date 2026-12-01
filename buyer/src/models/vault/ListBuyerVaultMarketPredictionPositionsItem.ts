import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketPredictionPositionsItem {
  id: string;
  marketId: string;
  ticker: string;
  title: string;
  expiryDay: string;
  marketStatus: string;
  venue: ListBuyerVaultMarketPredictionPositionsItemVenueEnum;
  playMoney: boolean;
  side?: string | null;
  contracts: number;
  costCents: number;
  realizedCents: number;
  feesCents: number;
  valueCents?: number | null;
  maxPayoutCents: number;
  status: string;
  payoutCents?: number | null;
  refundCents?: number | null;
  settledAt?: string | null;
  shareCardId?: string | null;
}

export enum ListBuyerVaultMarketPredictionPositionsItemVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function ListBuyerVaultMarketPredictionPositionsItemFromJSON(json: any): ListBuyerVaultMarketPredictionPositionsItem {
  return ListBuyerVaultMarketPredictionPositionsItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionPositionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionPositionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'marketId': json['marketId'],
    'ticker': json['ticker'],
    'title': json['title'],
    'expiryDay': json['expiryDay'],
    'marketStatus': json['marketStatus'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'side': !exists(json, 'side') ? undefined : json['side'],
    'contracts': json['contracts'],
    'costCents': json['costCents'],
    'realizedCents': json['realizedCents'],
    'feesCents': json['feesCents'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'maxPayoutCents': json['maxPayoutCents'],
    'status': json['status'],
    'payoutCents': !exists(json, 'payoutCents') ? undefined : json['payoutCents'],
    'refundCents': !exists(json, 'refundCents') ? undefined : json['refundCents'],
    'settledAt': !exists(json, 'settledAt') ? undefined : json['settledAt'],
    'shareCardId': !exists(json, 'shareCardId') ? undefined : json['shareCardId'],
  };
}

export function ListBuyerVaultMarketPredictionPositionsItemToJSON(value?: ListBuyerVaultMarketPredictionPositionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'marketId': value.marketId,
    'ticker': value.ticker,
    'title': value.title,
    'expiryDay': value.expiryDay,
    'marketStatus': value.marketStatus,
    'venue': value.venue,
    'playMoney': value.playMoney,
    'side': value.side,
    'contracts': value.contracts,
    'costCents': value.costCents,
    'realizedCents': value.realizedCents,
    'feesCents': value.feesCents,
    'valueCents': value.valueCents,
    'maxPayoutCents': value.maxPayoutCents,
    'status': value.status,
    'payoutCents': value.payoutCents,
    'refundCents': value.refundCents,
    'settledAt': value.settledAt,
    'shareCardId': value.shareCardId,
  };
}

