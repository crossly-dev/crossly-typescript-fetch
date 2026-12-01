import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexCalendarResponseCycles,
  GetVaultMarketIndexCalendarResponseCyclesFromJSON,
  GetVaultMarketIndexCalendarResponseCyclesFromJSONTyped,
  GetVaultMarketIndexCalendarResponseCyclesToJSON,
} from './GetVaultMarketIndexCalendarResponseCycles.ts';

export interface GetVaultMarketIndexCalendarResponse {
  methodVersion: string;
  cycles: Array<GetVaultMarketIndexCalendarResponseCycles>;
}

export function GetVaultMarketIndexCalendarResponseFromJSON(json: any): GetVaultMarketIndexCalendarResponse {
  return GetVaultMarketIndexCalendarResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexCalendarResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexCalendarResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'methodVersion': json['methodVersion'],
    'cycles': ((json['cycles'] as Array<any>).map(GetVaultMarketIndexCalendarResponseCyclesFromJSON)),
  };
}

export function GetVaultMarketIndexCalendarResponseToJSON(value?: GetVaultMarketIndexCalendarResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'methodVersion': value.methodVersion,
    'cycles': ((value.cycles as Array<any>).map(GetVaultMarketIndexCalendarResponseCyclesToJSON)),
  };
}

