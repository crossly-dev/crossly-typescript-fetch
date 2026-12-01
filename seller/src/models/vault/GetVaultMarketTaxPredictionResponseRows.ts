import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxPredictionResponseRows {
  positionId: string;
  marketId: string;
  ticker: string;
  title: string;
  expiryDay: string;
  venue: GetVaultMarketTaxPredictionResponseRowsVenueEnum;
  /**
   * The venue that reports it, in words.
   */
  reportedBy: string;
  status: GetVaultMarketTaxPredictionResponseRowsStatusEnum;
  outcome?: GetVaultMarketTaxPredictionResponseRowsOutcomeEnum;
  costCents: number;
  feesCents: number;
  payoutCents: number;
  refundCents: number;
  /**
   * Gains from closing trades before settlement.
   */
  realizedCents: number;
  /**
   * payout + refund + realized - cost - fees.
   */
  netCents: number;
  openedAt?: string | null;
  settledAt: string;
}

export enum GetVaultMarketTaxPredictionResponseRowsVenueEnum {
  Self = 'self',
  Partner = 'partner'
}/**
*/
export enum GetVaultMarketTaxPredictionResponseRowsStatusEnum {
  Void = 'void',
  Settled = 'settled'
}/**
*/
export enum GetVaultMarketTaxPredictionResponseRowsOutcomeEnum {
  Void = 'void',
  No = 'no',
  Yes = 'yes'
}

export function GetVaultMarketTaxPredictionResponseRowsFromJSON(json: any): GetVaultMarketTaxPredictionResponseRows {
  return GetVaultMarketTaxPredictionResponseRowsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxPredictionResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxPredictionResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positionId': json['positionId'],
    'marketId': json['marketId'],
    'ticker': json['ticker'],
    'title': json['title'],
    'expiryDay': json['expiryDay'],
    'venue': json['venue'],
    'reportedBy': json['reportedBy'],
    'status': json['status'],
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'costCents': json['costCents'],
    'feesCents': json['feesCents'],
    'payoutCents': json['payoutCents'],
    'refundCents': json['refundCents'],
    'realizedCents': json['realizedCents'],
    'netCents': json['netCents'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'settledAt': json['settledAt'],
  };
}

export function GetVaultMarketTaxPredictionResponseRowsToJSON(value?: GetVaultMarketTaxPredictionResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positionId': value.positionId,
    'marketId': value.marketId,
    'ticker': value.ticker,
    'title': value.title,
    'expiryDay': value.expiryDay,
    'venue': value.venue,
    'reportedBy': value.reportedBy,
    'status': value.status,
    'outcome': value.outcome,
    'costCents': value.costCents,
    'feesCents': value.feesCents,
    'payoutCents': value.payoutCents,
    'refundCents': value.refundCents,
    'realizedCents': value.realizedCents,
    'netCents': value.netCents,
    'openedAt': value.openedAt,
    'settledAt': value.settledAt,
  };
}

