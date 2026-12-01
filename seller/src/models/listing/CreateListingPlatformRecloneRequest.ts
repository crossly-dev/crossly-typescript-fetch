import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPlatformRecloneRequest {
  consent: boolean;
  acceptPendingOffers?: boolean;
  returnTo?: string;
}

export function CreateListingPlatformRecloneRequestFromJSON(json: any): CreateListingPlatformRecloneRequest {
  return CreateListingPlatformRecloneRequestFromJSONTyped(json, false);
}

export function CreateListingPlatformRecloneRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPlatformRecloneRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'consent': json['consent'],
    'acceptPendingOffers': !exists(json, 'acceptPendingOffers') ? undefined : json['acceptPendingOffers'],
    'returnTo': !exists(json, 'returnTo') ? undefined : json['returnTo'],
  };
}

export function CreateListingPlatformRecloneRequestToJSON(value?: CreateListingPlatformRecloneRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'consent': value.consent,
    'acceptPendingOffers': value.acceptPendingOffers,
    'returnTo': value.returnTo,
  };
}

