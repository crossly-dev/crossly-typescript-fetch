import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionChainResponseRowsCall {
  bidCents?: number | null;
  askCents?: number | null;
  bidQtyMilli?: number | null;
  askQtyMilli?: number | null;
  theoCents?: number | null;
  iv?: number | null;
  ivSource?: string | null;
  greeks?: { [key: string]: any; } | null;
  tradable: boolean;
  id: string;
  symbol: string;
  type: GetVaultMarketOptionChainResponseRowsCallTypeEnum;
  strikeCents: number;
  expiryDay: string;
  expiresAt: string;
  cycle: GetVaultMarketOptionChainResponseRowsCallCycleEnum;
  status: GetVaultMarketOptionChainResponseRowsCallStatusEnum;
  lastPriceCents?: number | null;
  openInterestMilli: number;
  partnerSymbol?: string | null;
  seriesId: string;
  underlyingKind: GetVaultMarketOptionChainResponseRowsCallUnderlyingKindEnum;
  underlying: string;
  underlyingName: string;
  code: string;
}

export enum GetVaultMarketOptionChainResponseRowsCallTypeEnum {
  Put = 'put',
  Call = 'call'
}/**
*/
export enum GetVaultMarketOptionChainResponseRowsCallCycleEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}/**
*/
export enum GetVaultMarketOptionChainResponseRowsCallStatusEnum {
  Expired = 'expired',
  Open = 'open',
  Delisted = 'delisted',
  Settled = 'settled',
  Frozen = 'frozen'
}/**
*/
export enum GetVaultMarketOptionChainResponseRowsCallUnderlyingKindEnum {
  Key = 'key',
  Share = 'share',
  Index = 'index'
}

export function GetVaultMarketOptionChainResponseRowsCallFromJSON(json: any): GetVaultMarketOptionChainResponseRowsCall {
  return GetVaultMarketOptionChainResponseRowsCallFromJSONTyped(json, false);
}

export function GetVaultMarketOptionChainResponseRowsCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseRowsCall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'askCents': !exists(json, 'askCents') ? undefined : json['askCents'],
    'bidQtyMilli': !exists(json, 'bidQtyMilli') ? undefined : json['bidQtyMilli'],
    'askQtyMilli': !exists(json, 'askQtyMilli') ? undefined : json['askQtyMilli'],
    'theoCents': !exists(json, 'theoCents') ? undefined : json['theoCents'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'ivSource': !exists(json, 'ivSource') ? undefined : json['ivSource'],
    'greeks': !exists(json, 'greeks') ? undefined : json['greeks'],
    'tradable': json['tradable'],
    'id': json['id'],
    'symbol': json['symbol'],
    'type': json['type'],
    'strikeCents': json['strikeCents'],
    'expiryDay': json['expiryDay'],
    'expiresAt': json['expiresAt'],
    'cycle': json['cycle'],
    'status': json['status'],
    'lastPriceCents': !exists(json, 'lastPriceCents') ? undefined : json['lastPriceCents'],
    'openInterestMilli': json['openInterestMilli'],
    'partnerSymbol': !exists(json, 'partnerSymbol') ? undefined : json['partnerSymbol'],
    'seriesId': json['seriesId'],
    'underlyingKind': json['underlyingKind'],
    'underlying': json['underlying'],
    'underlyingName': json['underlyingName'],
    'code': json['code'],
  };
}

export function GetVaultMarketOptionChainResponseRowsCallToJSON(value?: GetVaultMarketOptionChainResponseRowsCall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bidCents': value.bidCents,
    'askCents': value.askCents,
    'bidQtyMilli': value.bidQtyMilli,
    'askQtyMilli': value.askQtyMilli,
    'theoCents': value.theoCents,
    'iv': value.iv,
    'ivSource': value.ivSource,
    'greeks': value.greeks,
    'tradable': value.tradable,
    'id': value.id,
    'symbol': value.symbol,
    'type': value.type,
    'strikeCents': value.strikeCents,
    'expiryDay': value.expiryDay,
    'expiresAt': value.expiresAt,
    'cycle': value.cycle,
    'status': value.status,
    'lastPriceCents': value.lastPriceCents,
    'openInterestMilli': value.openInterestMilli,
    'partnerSymbol': value.partnerSymbol,
    'seriesId': value.seriesId,
    'underlyingKind': value.underlyingKind,
    'underlying': value.underlying,
    'underlyingName': value.underlyingName,
    'code': value.code,
  };
}

