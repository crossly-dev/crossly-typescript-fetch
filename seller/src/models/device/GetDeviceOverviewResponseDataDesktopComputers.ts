import { exists, mapValues } from '../../runtime.ts';
export interface GetDeviceOverviewResponseDataDesktopComputers {
  id: string;
  name: string;
  os?: string | null;
  capabilities: Array<string>;
  printers: Array<string>;
  defaultPrinter?: string | null;
  lastSeenAt?: string | null;
  online: boolean;
}

export function GetDeviceOverviewResponseDataDesktopComputersFromJSON(json: any): GetDeviceOverviewResponseDataDesktopComputers {
  return GetDeviceOverviewResponseDataDesktopComputersFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataDesktopComputersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataDesktopComputers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'os': !exists(json, 'os') ? undefined : json['os'],
    'capabilities': json['capabilities'],
    'printers': json['printers'],
    'defaultPrinter': !exists(json, 'defaultPrinter') ? undefined : json['defaultPrinter'],
    'lastSeenAt': !exists(json, 'lastSeenAt') ? undefined : json['lastSeenAt'],
    'online': json['online'],
  };
}

export function GetDeviceOverviewResponseDataDesktopComputersToJSON(value?: GetDeviceOverviewResponseDataDesktopComputers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'os': value.os,
    'capabilities': value.capabilities,
    'printers': value.printers,
    'defaultPrinter': value.defaultPrinter,
    'lastSeenAt': value.lastSeenAt,
    'online': value.online,
  };
}

