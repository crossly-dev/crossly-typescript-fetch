import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPulseResponseDataCares,
  GetWorldPulseResponseDataCaresFromJSON,
  GetWorldPulseResponseDataCaresFromJSONTyped,
  GetWorldPulseResponseDataCaresToJSON,
} from './GetWorldPulseResponseDataCares.ts';

export interface GetWorldPulseResponseData {
  /**
   * Public shop slugs with a sale today, most recent first.
   */
  busyShops: Array<string>;
  /**
   * ISO times of today's milestone sales (the step-th, 2*step-th, ...).
   */
  milestones: Array<string>;
  cares: GetWorldPulseResponseDataCares;
  updatedAt: string;
}

export function GetWorldPulseResponseDataFromJSON(json: any): GetWorldPulseResponseData {
  return GetWorldPulseResponseDataFromJSONTyped(json, false);
}

export function GetWorldPulseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPulseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'busyShops': json['busyShops'],
    'milestones': json['milestones'],
    'cares': GetWorldPulseResponseDataCaresFromJSON(json['cares']),
    'updatedAt': json['updatedAt'],
  };
}

export function GetWorldPulseResponseDataToJSON(value?: GetWorldPulseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'busyShops': value.busyShops,
    'milestones': value.milestones,
    'cares': GetWorldPulseResponseDataCaresToJSON(value.cares),
    'updatedAt': value.updatedAt,
  };
}

