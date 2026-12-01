import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerBreakResponseDataSeller {
  username?: string | null;
  displayName?: string | null;
}

export function GetBuyerBreakResponseDataSellerFromJSON(json: any): GetBuyerBreakResponseDataSeller {
  return GetBuyerBreakResponseDataSellerFromJSONTyped(json, false);
}

export function GetBuyerBreakResponseDataSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponseDataSeller {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
  };
}

export function GetBuyerBreakResponseDataSellerToJSON(value?: GetBuyerBreakResponseDataSeller | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'displayName': value.displayName,
  };
}

