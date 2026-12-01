import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionProposalsItem {
  earns: string;
  userId?: string | null;
  reviewedBy?: string | null;
  id: string;
  underlyingKind: ListVaultMarketPredictionProposalsItemUnderlyingKindEnum;
  underlyingRef: string;
  underlyingName?: string | null;
  shape: ListVaultMarketPredictionProposalsItemShapeEnum;
  strike?: number | null;
  strikeLow?: number | null;
  strikeHigh?: number | null;
  expiryDay: string;
  note?: string | null;
  referenceValue?: number | null;
  problems: Array<string>;
  status: ListVaultMarketPredictionProposalsItemStatusEnum;
  decisionNote?: string | null;
  reviewedAt?: string | null;
  marketId?: string | null;
  seriesId?: string | null;
  createdAt: string;
}

export enum ListVaultMarketPredictionProposalsItemUnderlyingKindEnum {
  Index = 'index',
  BookKey = 'book_key'
}/**
*/
export enum ListVaultMarketPredictionProposalsItemShapeEnum {
  Range = 'range',
  Bucket = 'bucket',
  CloseAbove = 'close_above',
  CloseBelow = 'close_below',
  Touch = 'touch',
  Outperform = 'outperform'
}/**
*/
export enum ListVaultMarketPredictionProposalsItemStatusEnum {
  Pending = 'pending',
  Listed = 'listed',
  Rejected = 'rejected',
  Approved = 'approved',
  Withdrawn = 'withdrawn'
}

export function ListVaultMarketPredictionProposalsItemFromJSON(json: any): ListVaultMarketPredictionProposalsItem {
  return ListVaultMarketPredictionProposalsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionProposalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionProposalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'earns': json['earns'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'reviewedBy': !exists(json, 'reviewedBy') ? undefined : json['reviewedBy'],
    'id': json['id'],
    'underlyingKind': json['underlyingKind'],
    'underlyingRef': json['underlyingRef'],
    'underlyingName': !exists(json, 'underlyingName') ? undefined : json['underlyingName'],
    'shape': json['shape'],
    'strike': !exists(json, 'strike') ? undefined : json['strike'],
    'strikeLow': !exists(json, 'strikeLow') ? undefined : json['strikeLow'],
    'strikeHigh': !exists(json, 'strikeHigh') ? undefined : json['strikeHigh'],
    'expiryDay': json['expiryDay'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'referenceValue': !exists(json, 'referenceValue') ? undefined : json['referenceValue'],
    'problems': json['problems'],
    'status': json['status'],
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
    'reviewedAt': !exists(json, 'reviewedAt') ? undefined : json['reviewedAt'],
    'marketId': !exists(json, 'marketId') ? undefined : json['marketId'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketPredictionProposalsItemToJSON(value?: ListVaultMarketPredictionProposalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'earns': value.earns,
    'userId': value.userId,
    'reviewedBy': value.reviewedBy,
    'id': value.id,
    'underlyingKind': value.underlyingKind,
    'underlyingRef': value.underlyingRef,
    'underlyingName': value.underlyingName,
    'shape': value.shape,
    'strike': value.strike,
    'strikeLow': value.strikeLow,
    'strikeHigh': value.strikeHigh,
    'expiryDay': value.expiryDay,
    'note': value.note,
    'referenceValue': value.referenceValue,
    'problems': value.problems,
    'status': value.status,
    'decisionNote': value.decisionNote,
    'reviewedAt': value.reviewedAt,
    'marketId': value.marketId,
    'seriesId': value.seriesId,
    'createdAt': value.createdAt,
  };
}

