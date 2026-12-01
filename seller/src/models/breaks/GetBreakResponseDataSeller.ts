import { exists, mapValues } from '../../runtime.ts';
export interface GetBreakResponseDataSeller {
  username?: string | null;
  displayName?: string | null;
}

export function GetBreakResponseDataSellerFromJSON(json: any): GetBreakResponseDataSeller {
  return GetBreakResponseDataSellerFromJSONTyped(json, false);
}

export function GetBreakResponseDataSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseDataSeller {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
  };
}

export function GetBreakResponseDataSellerToJSON(value?: GetBreakResponseDataSeller | null): any {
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

