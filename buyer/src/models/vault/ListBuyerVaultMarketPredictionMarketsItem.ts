import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketPredictionMarketsItemProbability,
  ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSON,
  ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSONTyped,
  ListBuyerVaultMarketPredictionMarketsItemProbabilityToJSON,
} from './ListBuyerVaultMarketPredictionMarketsItemProbability.ts';

export interface ListBuyerVaultMarketPredictionMarketsItem {
  id: string;
  ticker: string;
  title: string;
  shape: string;
  underlyingKind: ListBuyerVaultMarketPredictionMarketsItemUnderlyingKindEnum;
  bookKey?: string | null;
  indexId?: string | null;
  indexBId?: string | null;
  underlyingName: string;
  underlyingNameB?: string | null;
  strike?: number | null;
  strikeLow?: number | null;
  strikeHigh?: number | null;
  unit: ListBuyerVaultMarketPredictionMarketsItemUnitEnum;
  strikeLabel?: string | null;
  eventId: string;
  seriesId: string;
  proposed: boolean;
  expiryDay: string;
  closesAt: string;
  status: string;
  haltedReason?: string | null;
  yesBidCents?: number | null;
  yesAskCents?: number | null;
  lastYesCents?: number | null;
  volumeContracts: number;
  openInterest: number;
  seriesCode: string;
  probability: ListBuyerVaultMarketPredictionMarketsItemProbability;
}

export enum ListBuyerVaultMarketPredictionMarketsItemUnderlyingKindEnum {
  Index = 'index',
  BookKey = 'book_key',
  CategoryPair = 'category_pair'
}/**
*/
export enum ListBuyerVaultMarketPredictionMarketsItemUnitEnum {
  Cents = 'cents',
  Points = 'points'
}

export function ListBuyerVaultMarketPredictionMarketsItemFromJSON(json: any): ListBuyerVaultMarketPredictionMarketsItem {
  return ListBuyerVaultMarketPredictionMarketsItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionMarketsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionMarketsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'ticker': json['ticker'],
    'title': json['title'],
    'shape': json['shape'],
    'underlyingKind': json['underlyingKind'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'indexId': !exists(json, 'indexId') ? undefined : json['indexId'],
    'indexBId': !exists(json, 'indexBId') ? undefined : json['indexBId'],
    'underlyingName': json['underlyingName'],
    'underlyingNameB': !exists(json, 'underlyingNameB') ? undefined : json['underlyingNameB'],
    'strike': !exists(json, 'strike') ? undefined : json['strike'],
    'strikeLow': !exists(json, 'strikeLow') ? undefined : json['strikeLow'],
    'strikeHigh': !exists(json, 'strikeHigh') ? undefined : json['strikeHigh'],
    'unit': json['unit'],
    'strikeLabel': !exists(json, 'strikeLabel') ? undefined : json['strikeLabel'],
    'eventId': json['eventId'],
    'seriesId': json['seriesId'],
    'proposed': json['proposed'],
    'expiryDay': json['expiryDay'],
    'closesAt': json['closesAt'],
    'status': json['status'],
    'haltedReason': !exists(json, 'haltedReason') ? undefined : json['haltedReason'],
    'yesBidCents': !exists(json, 'yesBidCents') ? undefined : json['yesBidCents'],
    'yesAskCents': !exists(json, 'yesAskCents') ? undefined : json['yesAskCents'],
    'lastYesCents': !exists(json, 'lastYesCents') ? undefined : json['lastYesCents'],
    'volumeContracts': json['volumeContracts'],
    'openInterest': json['openInterest'],
    'seriesCode': json['seriesCode'],
    'probability': ListBuyerVaultMarketPredictionMarketsItemProbabilityFromJSON(json['probability']),
  };
}

export function ListBuyerVaultMarketPredictionMarketsItemToJSON(value?: ListBuyerVaultMarketPredictionMarketsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'ticker': value.ticker,
    'title': value.title,
    'shape': value.shape,
    'underlyingKind': value.underlyingKind,
    'bookKey': value.bookKey,
    'indexId': value.indexId,
    'indexBId': value.indexBId,
    'underlyingName': value.underlyingName,
    'underlyingNameB': value.underlyingNameB,
    'strike': value.strike,
    'strikeLow': value.strikeLow,
    'strikeHigh': value.strikeHigh,
    'unit': value.unit,
    'strikeLabel': value.strikeLabel,
    'eventId': value.eventId,
    'seriesId': value.seriesId,
    'proposed': value.proposed,
    'expiryDay': value.expiryDay,
    'closesAt': value.closesAt,
    'status': value.status,
    'haltedReason': value.haltedReason,
    'yesBidCents': value.yesBidCents,
    'yesAskCents': value.yesAskCents,
    'lastYesCents': value.lastYesCents,
    'volumeContracts': value.volumeContracts,
    'openInterest': value.openInterest,
    'seriesCode': value.seriesCode,
    'probability': ListBuyerVaultMarketPredictionMarketsItemProbabilityToJSON(value.probability),
  };
}

