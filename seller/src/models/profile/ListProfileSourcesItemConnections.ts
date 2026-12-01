import { exists, mapValues } from '../../runtime.ts';
export interface ListProfileSourcesItemConnections {
  id: string;
  platform: string;
  username?: string | null;
  active: boolean;
}

export function ListProfileSourcesItemConnectionsFromJSON(json: any): ListProfileSourcesItemConnections {
  return ListProfileSourcesItemConnectionsFromJSONTyped(json, false);
}

export function ListProfileSourcesItemConnectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileSourcesItemConnections {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'username': !exists(json, 'username') ? undefined : json['username'],
    'active': json['active'],
  };
}

export function ListProfileSourcesItemConnectionsToJSON(value?: ListProfileSourcesItemConnections | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'username': value.username,
    'active': value.active,
  };
}

