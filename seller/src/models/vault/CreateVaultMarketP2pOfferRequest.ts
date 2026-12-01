import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketP2pOfferRequest {
  principalCents: number;
  aprBps: number;
  /**
   * Lend against any unit of this item (book key: variantId:condition:gradeKey)…
   */
  bookKey?: string | null;
  /**
   * …or against this one unit. Exactly one of the two.
   */
  vaultItemId?: string | null;
  maxLoans?: number;
  expiresInDays?: number | null;
  note?: string | null;
}

export function CreateVaultMarketP2pOfferRequestFromJSON(json: any): CreateVaultMarketP2pOfferRequest {
  return CreateVaultMarketP2pOfferRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketP2pOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'principalCents': json['principalCents'],
    'aprBps': json['aprBps'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'maxLoans': !exists(json, 'maxLoans') ? undefined : json['maxLoans'],
    'expiresInDays': !exists(json, 'expiresInDays') ? undefined : json['expiresInDays'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateVaultMarketP2pOfferRequestToJSON(value?: CreateVaultMarketP2pOfferRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'principalCents': value.principalCents,
    'aprBps': value.aprBps,
    'bookKey': value.bookKey,
    'vaultItemId': value.vaultItemId,
    'maxLoans': value.maxLoans,
    'expiresInDays': value.expiresInDays,
    'note': value.note,
  };
}

