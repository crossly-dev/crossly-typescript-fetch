import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmContractBookResponseBids,
  GetVaultMarketDcmContractBookResponseBidsFromJSON,
  GetVaultMarketDcmContractBookResponseBidsFromJSONTyped,
  GetVaultMarketDcmContractBookResponseBidsToJSON,
} from './GetVaultMarketDcmContractBookResponseBids.ts';
import {
  GetVaultMarketDcmContractBookResponseCrosslyIndex,
  GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSON,
  GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSONTyped,
  GetVaultMarketDcmContractBookResponseCrosslyIndexToJSON,
} from './GetVaultMarketDcmContractBookResponseCrosslyIndex.ts';

export interface GetVaultMarketDcmContractBookResponse {
  spreadBps?: number | null;
  basisBps?: number | null;
  crosslyIndex?: GetVaultMarketDcmContractBookResponseCrosslyIndex | null;
  readOnly: string;
  fetchedAt: string;
  bids: Array<GetVaultMarketDcmContractBookResponseBids>;
  asks: Array<GetVaultMarketDcmContractBookResponseBids>;
  markPrice?: number | null;
  indexPrice?: number | null;
  lastPrice?: number | null;
  openInterest?: number | null;
  volume24h?: number | null;
  asOf?: string | null;
  dcm: string;
  symbol: string;
  kind: GetVaultMarketDcmContractBookResponseKindEnum;
}

export enum GetVaultMarketDcmContractBookResponseKindEnum {
  Option = 'option',
  Perp = 'perp',
  Future = 'future'
}

export function GetVaultMarketDcmContractBookResponseFromJSON(json: any): GetVaultMarketDcmContractBookResponse {
  return GetVaultMarketDcmContractBookResponseFromJSONTyped(json, false);
}

export function GetVaultMarketDcmContractBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spreadBps': !exists(json, 'spreadBps') ? undefined : json['spreadBps'],
    'basisBps': !exists(json, 'basisBps') ? undefined : json['basisBps'],
    'crosslyIndex': !exists(json, 'crosslyIndex') ? undefined : GetVaultMarketDcmContractBookResponseCrosslyIndexFromJSON(json['crosslyIndex']),
    'readOnly': json['readOnly'],
    'fetchedAt': json['fetchedAt'],
    'bids': ((json['bids'] as Array<any>).map(GetVaultMarketDcmContractBookResponseBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetVaultMarketDcmContractBookResponseBidsFromJSON)),
    'markPrice': !exists(json, 'markPrice') ? undefined : json['markPrice'],
    'indexPrice': !exists(json, 'indexPrice') ? undefined : json['indexPrice'],
    'lastPrice': !exists(json, 'lastPrice') ? undefined : json['lastPrice'],
    'openInterest': !exists(json, 'openInterest') ? undefined : json['openInterest'],
    'volume24h': !exists(json, 'volume24h') ? undefined : json['volume24h'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'dcm': json['dcm'],
    'symbol': json['symbol'],
    'kind': json['kind'],
  };
}

export function GetVaultMarketDcmContractBookResponseToJSON(value?: GetVaultMarketDcmContractBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spreadBps': value.spreadBps,
    'basisBps': value.basisBps,
    'crosslyIndex': GetVaultMarketDcmContractBookResponseCrosslyIndexToJSON(value.crosslyIndex),
    'readOnly': value.readOnly,
    'fetchedAt': value.fetchedAt,
    'bids': ((value.bids as Array<any>).map(GetVaultMarketDcmContractBookResponseBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetVaultMarketDcmContractBookResponseBidsToJSON)),
    'markPrice': value.markPrice,
    'indexPrice': value.indexPrice,
    'lastPrice': value.lastPrice,
    'openInterest': value.openInterest,
    'volume24h': value.volume24h,
    'asOf': value.asOf,
    'dcm': value.dcm,
    'symbol': value.symbol,
    'kind': value.kind,
  };
}

