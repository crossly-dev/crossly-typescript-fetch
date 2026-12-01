import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeviceOverviewResponseDataDesktop,
  GetDeviceOverviewResponseDataDesktopFromJSON,
  GetDeviceOverviewResponseDataDesktopFromJSONTyped,
  GetDeviceOverviewResponseDataDesktopToJSON,
} from './GetDeviceOverviewResponseDataDesktop.ts';
import {
  GetDeviceOverviewResponseDataExtension,
  GetDeviceOverviewResponseDataExtensionFromJSON,
  GetDeviceOverviewResponseDataExtensionFromJSONTyped,
  GetDeviceOverviewResponseDataExtensionToJSON,
} from './GetDeviceOverviewResponseDataExtension.ts';
import {
  GetDeviceOverviewResponseDataPhones,
  GetDeviceOverviewResponseDataPhonesFromJSON,
  GetDeviceOverviewResponseDataPhonesFromJSONTyped,
  GetDeviceOverviewResponseDataPhonesToJSON,
} from './GetDeviceOverviewResponseDataPhones.ts';
import {
  GetDeviceOverviewResponseDataPrint,
  GetDeviceOverviewResponseDataPrintFromJSON,
  GetDeviceOverviewResponseDataPrintFromJSONTyped,
  GetDeviceOverviewResponseDataPrintToJSON,
} from './GetDeviceOverviewResponseDataPrint.ts';

export interface GetDeviceOverviewResponseData {
  extension: GetDeviceOverviewResponseDataExtension;
  desktop: GetDeviceOverviewResponseDataDesktop;
  phones: GetDeviceOverviewResponseDataPhones;
  print: GetDeviceOverviewResponseDataPrint;
}

export function GetDeviceOverviewResponseDataFromJSON(json: any): GetDeviceOverviewResponseData {
  return GetDeviceOverviewResponseDataFromJSONTyped(json, false);
}

export function GetDeviceOverviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'extension': GetDeviceOverviewResponseDataExtensionFromJSON(json['extension']),
    'desktop': GetDeviceOverviewResponseDataDesktopFromJSON(json['desktop']),
    'phones': GetDeviceOverviewResponseDataPhonesFromJSON(json['phones']),
    'print': GetDeviceOverviewResponseDataPrintFromJSON(json['print']),
  };
}

export function GetDeviceOverviewResponseDataToJSON(value?: GetDeviceOverviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'extension': GetDeviceOverviewResponseDataExtensionToJSON(value.extension),
    'desktop': GetDeviceOverviewResponseDataDesktopToJSON(value.desktop),
    'phones': GetDeviceOverviewResponseDataPhonesToJSON(value.phones),
    'print': GetDeviceOverviewResponseDataPrintToJSON(value.print),
  };
}

