import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataAuthenticated {
  certificateUrl?: string | null;
  at?: string | null;
}

export function GetBuyerPassportResponseDataAuthenticatedFromJSON(json: any): GetBuyerPassportResponseDataAuthenticated {
  return GetBuyerPassportResponseDataAuthenticatedFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataAuthenticatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataAuthenticated {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'certificateUrl': !exists(json, 'certificateUrl') ? undefined : json['certificateUrl'],
    'at': !exists(json, 'at') ? undefined : json['at'],
  };
}

export function GetBuyerPassportResponseDataAuthenticatedToJSON(value?: GetBuyerPassportResponseDataAuthenticated | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'certificateUrl': value.certificateUrl,
    'at': value.at,
  };
}

