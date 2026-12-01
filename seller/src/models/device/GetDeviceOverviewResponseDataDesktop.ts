import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceOverviewResponseDataDesktopComputers,
  GetDeviceOverviewResponseDataDesktopComputersFromJSON,
  GetDeviceOverviewResponseDataDesktopComputersFromJSONTyped,
  GetDeviceOverviewResponseDataDesktopComputersToJSON,
} from './GetDeviceOverviewResponseDataDesktopComputers.ts';

export interface GetDeviceOverviewResponseDataDesktop {
  computers: Array<GetDeviceOverviewResponseDataDesktopComputers>;
}

export function GetDeviceOverviewResponseDataDesktopFromJSON(json: any): GetDeviceOverviewResponseDataDesktop {
  return GetDeviceOverviewResponseDataDesktopFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataDesktopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataDesktop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'computers': ((json['computers'] as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersFromJSON)),
  };
}

export function GetDeviceOverviewResponseDataDesktopToJSON(value?: GetDeviceOverviewResponseDataDesktop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'computers': ((value.computers as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersToJSON)),
  };
}

