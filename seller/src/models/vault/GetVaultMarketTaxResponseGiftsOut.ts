import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseGiftsOut {
  vaultItemId: string;
  title?: string | null;
  kind: GetVaultMarketTaxResponseGiftsOutKindEnum;
  at: Date;
  basisCents?: number | null;
  acquiredAt?: Date | null;
  markCents?: number | null;
}

export enum GetVaultMarketTaxResponseGiftsOutKindEnum {
  Donate = 'donate',
  GiftOut = 'gift_out'
}

export function GetVaultMarketTaxResponseGiftsOutFromJSON(json: any): GetVaultMarketTaxResponseGiftsOut {
  return GetVaultMarketTaxResponseGiftsOutFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseGiftsOutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseGiftsOut {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'kind': json['kind'],
    'at': (new Date(json['at'])),
    'basisCents': !exists(json, 'basisCents') ? undefined : json['basisCents'],
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : (json['acquiredAt'] === null ? null : new Date(json['acquiredAt'])),
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
  };
}

export function GetVaultMarketTaxResponseGiftsOutToJSON(value?: GetVaultMarketTaxResponseGiftsOut | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'title': value.title,
    'kind': value.kind,
    'at': (value.at.toISOString()),
    'basisCents': value.basisCents,
    'acquiredAt': value.acquiredAt === undefined ? undefined : (value.acquiredAt === null ? null : value.acquiredAt.toISOString()),
    'markCents': value.markCents,
  };
}

