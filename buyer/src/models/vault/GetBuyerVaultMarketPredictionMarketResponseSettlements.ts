import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketPredictionMarketResponseSettlements {
  id: string;
  marketId: string;
  outcome: GetBuyerVaultMarketPredictionMarketResponseSettlementsOutcomeEnum;
  value?: number | null;
  reason: string;
  source: { [key: string]: any; };
  rulesHash: string;
  supersedes?: string | null;
  computedBy: string;
  prevHash: string;
  hash: string;
  at: string;
  review?: string | null;
  disputeUntil?: string | null;
  disputeReason?: string | null;
  decisionNote?: string | null;
}

export enum GetBuyerVaultMarketPredictionMarketResponseSettlementsOutcomeEnum {
  Void = 'void',
  No = 'no',
  Yes = 'yes'
}

export function GetBuyerVaultMarketPredictionMarketResponseSettlementsFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseSettlements {
  return GetBuyerVaultMarketPredictionMarketResponseSettlementsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketResponseSettlementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseSettlements {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'marketId': json['marketId'],
    'outcome': json['outcome'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'reason': json['reason'],
    'source': json['source'],
    'rulesHash': json['rulesHash'],
    'supersedes': !exists(json, 'supersedes') ? undefined : json['supersedes'],
    'computedBy': json['computedBy'],
    'prevHash': json['prevHash'],
    'hash': json['hash'],
    'at': json['at'],
    'review': !exists(json, 'review') ? undefined : json['review'],
    'disputeUntil': !exists(json, 'disputeUntil') ? undefined : json['disputeUntil'],
    'disputeReason': !exists(json, 'disputeReason') ? undefined : json['disputeReason'],
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
  };
}

export function GetBuyerVaultMarketPredictionMarketResponseSettlementsToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseSettlements | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'marketId': value.marketId,
    'outcome': value.outcome,
    'value': value.value,
    'reason': value.reason,
    'source': value.source,
    'rulesHash': value.rulesHash,
    'supersedes': value.supersedes,
    'computedBy': value.computedBy,
    'prevHash': value.prevHash,
    'hash': value.hash,
    'at': value.at,
    'review': value.review,
    'disputeUntil': value.disputeUntil,
    'disputeReason': value.disputeReason,
    'decisionNote': value.decisionNote,
  };
}

