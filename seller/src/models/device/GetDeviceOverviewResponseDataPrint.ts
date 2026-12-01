import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceOverviewResponseDataDesktopComputers,
  GetDeviceOverviewResponseDataDesktopComputersFromJSON,
  GetDeviceOverviewResponseDataDesktopComputersFromJSONTyped,
  GetDeviceOverviewResponseDataDesktopComputersToJSON,
} from './GetDeviceOverviewResponseDataDesktopComputers.ts';

export interface GetDeviceOverviewResponseDataPrint {
  agents: Array<GetDeviceOverviewResponseDataDesktopComputers>;
}

export function GetDeviceOverviewResponseDataPrintFromJSON(json: any): GetDeviceOverviewResponseDataPrint {
  return GetDeviceOverviewResponseDataPrintFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataPrintFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataPrint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'agents': ((json['agents'] as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersFromJSON)),
  };
}

export function GetDeviceOverviewResponseDataPrintToJSON(value?: GetDeviceOverviewResponseDataPrint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'agents': ((value.agents as Array<any>).map(GetDeviceOverviewResponseDataDesktopComputersToJSON)),
  };
}

