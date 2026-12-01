import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3TokenRefreshResponse {
  refreshed: boolean;
  imageChanged: boolean;
}

export function CreateWeb3TokenRefreshResponseFromJSON(json: any): CreateWeb3TokenRefreshResponse {
  return CreateWeb3TokenRefreshResponseFromJSONTyped(json, false);
}

export function CreateWeb3TokenRefreshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3TokenRefreshResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refreshed': json['refreshed'],
    'imageChanged': json['imageChanged'],
  };
}

export function CreateWeb3TokenRefreshResponseToJSON(value?: CreateWeb3TokenRefreshResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refreshed': value.refreshed,
    'imageChanged': value.imageChanged,
  };
}

