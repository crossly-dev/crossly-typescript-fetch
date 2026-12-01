import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketOfferAlertResponse {
  bookKey: string;
  alertCents?: number | null;
  muted: boolean;
}

export function UpdateVaultMarketOfferAlertResponseFromJSON(json: any): UpdateVaultMarketOfferAlertResponse {
  return UpdateVaultMarketOfferAlertResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketOfferAlertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketOfferAlertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'alertCents': !exists(json, 'alertCents') ? undefined : json['alertCents'],
    'muted': json['muted'],
  };
}

export function UpdateVaultMarketOfferAlertResponseToJSON(value?: UpdateVaultMarketOfferAlertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'alertCents': value.alertCents,
    'muted': value.muted,
  };
}

