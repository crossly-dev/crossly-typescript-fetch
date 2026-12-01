import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionExtensionOnlineResponse {
  online: boolean;
}

export function GetConnectionExtensionOnlineResponseFromJSON(json: any): GetConnectionExtensionOnlineResponse {
  return GetConnectionExtensionOnlineResponseFromJSONTyped(json, false);
}

export function GetConnectionExtensionOnlineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionExtensionOnlineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'online': json['online'],
  };
}

export function GetConnectionExtensionOnlineResponseToJSON(value?: GetConnectionExtensionOnlineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'online': value.online,
  };
}

