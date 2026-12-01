import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataConnections {
  platform: string;
  username?: string | null;
}

export function GetSellerProfileResponseDataConnectionsFromJSON(json: any): GetSellerProfileResponseDataConnections {
  return GetSellerProfileResponseDataConnectionsFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataConnectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataConnections {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'username': !exists(json, 'username') ? undefined : json['username'],
  };
}

export function GetSellerProfileResponseDataConnectionsToJSON(value?: GetSellerProfileResponseDataConnections | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'username': value.username,
  };
}

