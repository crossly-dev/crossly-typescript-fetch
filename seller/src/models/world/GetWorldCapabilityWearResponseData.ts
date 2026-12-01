import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCapabilityWearResponseDataPicks,
  GetWorldCapabilityWearResponseDataPicksFromJSON,
  GetWorldCapabilityWearResponseDataPicksFromJSONTyped,
  GetWorldCapabilityWearResponseDataPicksToJSON,
} from './GetWorldCapabilityWearResponseDataPicks.ts';
import {
  GetWorldCapabilityWearResponseDataWorn,
  GetWorldCapabilityWearResponseDataWornFromJSON,
  GetWorldCapabilityWearResponseDataWornFromJSONTyped,
  GetWorldCapabilityWearResponseDataWornToJSON,
} from './GetWorldCapabilityWearResponseDataWorn.ts';

export interface GetWorldCapabilityWearResponseData {
  picks: GetWorldCapabilityWearResponseDataPicks;
  worn: Array<GetWorldCapabilityWearResponseDataWorn>;
}

export function GetWorldCapabilityWearResponseDataFromJSON(json: any): GetWorldCapabilityWearResponseData {
  return GetWorldCapabilityWearResponseDataFromJSONTyped(json, false);
}

export function GetWorldCapabilityWearResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'picks': GetWorldCapabilityWearResponseDataPicksFromJSON(json['picks']),
    'worn': ((json['worn'] as Array<any>).map(GetWorldCapabilityWearResponseDataWornFromJSON)),
  };
}

export function GetWorldCapabilityWearResponseDataToJSON(value?: GetWorldCapabilityWearResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'picks': GetWorldCapabilityWearResponseDataPicksToJSON(value.picks),
    'worn': ((value.worn as Array<any>).map(GetWorldCapabilityWearResponseDataWornToJSON)),
  };
}

