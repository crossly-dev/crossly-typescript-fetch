import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalIdentityStartResponseData {
  alreadyVerified?: boolean;
  clientSecret?: string | null;
  url?: string | null;
  verificationId?: string;
}

export function CreateBuyerRentalIdentityStartResponseDataFromJSON(json: any): CreateBuyerRentalIdentityStartResponseData {
  return CreateBuyerRentalIdentityStartResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerRentalIdentityStartResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalIdentityStartResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'alreadyVerified': !exists(json, 'alreadyVerified') ? undefined : json['alreadyVerified'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'verificationId': !exists(json, 'verificationId') ? undefined : json['verificationId'],
  };
}

export function CreateBuyerRentalIdentityStartResponseDataToJSON(value?: CreateBuyerRentalIdentityStartResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'alreadyVerified': value.alreadyVerified,
    'clientSecret': value.clientSecret,
    'url': value.url,
    'verificationId': value.verificationId,
  };
}

