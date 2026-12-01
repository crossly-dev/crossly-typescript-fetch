import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDcmLinkResponseOneOfPositions {
  symbol: string;
  side: CreateVaultMarketDcmLinkResponseOneOfPositionsSideEnum;
  contracts: number;
  entryPrice?: number | null;
  markPrice?: number | null;
  unrealizedPnlCents?: number | null;
  marginCents?: number | null;
  liquidationPrice?: number | null;
  kind?: string | null;
  indexSlug?: string | null;
  notionalCents?: number | null;
}

export enum CreateVaultMarketDcmLinkResponseOneOfPositionsSideEnum {
  Short = 'short',
  Long = 'long'
}

export function CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON(json: any): CreateVaultMarketDcmLinkResponseOneOfPositions {
  return CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSONTyped(json, false);
}

export function CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkResponseOneOfPositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'side': json['side'],
    'contracts': json['contracts'],
    'entryPrice': !exists(json, 'entryPrice') ? undefined : json['entryPrice'],
    'markPrice': !exists(json, 'markPrice') ? undefined : json['markPrice'],
    'unrealizedPnlCents': !exists(json, 'unrealizedPnlCents') ? undefined : json['unrealizedPnlCents'],
    'marginCents': !exists(json, 'marginCents') ? undefined : json['marginCents'],
    'liquidationPrice': !exists(json, 'liquidationPrice') ? undefined : json['liquidationPrice'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'indexSlug': !exists(json, 'indexSlug') ? undefined : json['indexSlug'],
    'notionalCents': !exists(json, 'notionalCents') ? undefined : json['notionalCents'],
  };
}

export function CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON(value?: CreateVaultMarketDcmLinkResponseOneOfPositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'side': value.side,
    'contracts': value.contracts,
    'entryPrice': value.entryPrice,
    'markPrice': value.markPrice,
    'unrealizedPnlCents': value.unrealizedPnlCents,
    'marginCents': value.marginCents,
    'liquidationPrice': value.liquidationPrice,
    'kind': value.kind,
    'indexSlug': value.indexSlug,
    'notionalCents': value.notionalCents,
  };
}

