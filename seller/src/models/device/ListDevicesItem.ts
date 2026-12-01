import { exists, mapValues } from '../../runtime.ts';
export interface ListDevicesItem {
  capabilities: Array<string>;
  lastSeenAt?: string | null;
  createdAt: string;
  id: string;
  name: string;
  os?: string | null;
  version?: string | null;
}

export function ListDevicesItemFromJSON(json: any): ListDevicesItem {
  return ListDevicesItemFromJSONTyped(json, false);
}

export function ListDevicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDevicesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'capabilities': json['capabilities'],
    'lastSeenAt': !exists(json, 'lastSeenAt') ? undefined : json['lastSeenAt'],
    'createdAt': json['createdAt'],
    'id': json['id'],
    'name': json['name'],
    'os': !exists(json, 'os') ? undefined : json['os'],
    'version': !exists(json, 'version') ? undefined : json['version'],
  };
}

export function ListDevicesItemToJSON(value?: ListDevicesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'capabilities': value.capabilities,
    'lastSeenAt': value.lastSeenAt,
    'createdAt': value.createdAt,
    'id': value.id,
    'name': value.name,
    'os': value.os,
    'version': value.version,
  };
}

