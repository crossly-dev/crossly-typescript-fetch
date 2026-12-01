import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionPositionResponsePositionsContract {
  id: string;
  symbol: string;
  type: GetBuyerVaultMarketOptionPositionResponsePositionsContractTypeEnum;
  strikeCents: number;
  expiryDay: string;
  expiresAt: string;
  cycle: GetBuyerVaultMarketOptionPositionResponsePositionsContractCycleEnum;
  status: GetBuyerVaultMarketOptionPositionResponsePositionsContractStatusEnum;
  lastPriceCents?: number | null;
  openInterestMilli: number;
  partnerSymbol?: string | null;
  seriesId: string;
  underlyingKind: GetBuyerVaultMarketOptionPositionResponsePositionsContractUnderlyingKindEnum;
  underlying: string;
  underlyingName: string;
  code: string;
}

export enum GetBuyerVaultMarketOptionPositionResponsePositionsContractTypeEnum {
  Put = 'put',
  Call = 'call'
}/**
*/
export enum GetBuyerVaultMarketOptionPositionResponsePositionsContractCycleEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}/**
*/
export enum GetBuyerVaultMarketOptionPositionResponsePositionsContractStatusEnum {
  Expired = 'expired',
  Open = 'open',
  Delisted = 'delisted',
  Settled = 'settled',
  Frozen = 'frozen'
}/**
*/
export enum GetBuyerVaultMarketOptionPositionResponsePositionsContractUnderlyingKindEnum {
  Key = 'key',
  Share = 'share',
  Index = 'index'
}

export function GetBuyerVaultMarketOptionPositionResponsePositionsContractFromJSON(json: any): GetBuyerVaultMarketOptionPositionResponsePositionsContract {
  return GetBuyerVaultMarketOptionPositionResponsePositionsContractFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionPositionResponsePositionsContractFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionPositionResponsePositionsContract {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function GetBuyerVaultMarketOptionPositionResponsePositionsContractToJSON(value?: GetBuyerVaultMarketOptionPositionResponsePositionsContract | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

