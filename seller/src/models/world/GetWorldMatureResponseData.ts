import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldMatureResponseDataAgeCheck,
  GetWorldMatureResponseDataAgeCheckFromJSON,
  GetWorldMatureResponseDataAgeCheckFromJSONTyped,
  GetWorldMatureResponseDataAgeCheckToJSON,
} from './GetWorldMatureResponseDataAgeCheck.ts';
import {
  GetWorldMatureResponseDataSteps,
  GetWorldMatureResponseDataStepsFromJSON,
  GetWorldMatureResponseDataStepsFromJSONTyped,
  GetWorldMatureResponseDataStepsToJSON,
} from './GetWorldMatureResponseDataSteps.ts';

export interface GetWorldMatureResponseData {
  eligible: boolean;
  showMature: boolean;
  /**
   * Steps still to take, in order, each with its words and whether the viewer can act on it.
   */
  steps: Array<GetWorldMatureResponseDataSteps>;
  ageCheck: GetWorldMatureResponseDataAgeCheck;
  restricted: boolean;
  region: string;
}

export function GetWorldMatureResponseDataFromJSON(json: any): GetWorldMatureResponseData {
  return GetWorldMatureResponseDataFromJSONTyped(json, false);
}

export function GetWorldMatureResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMatureResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'showMature': json['showMature'],
    'steps': ((json['steps'] as Array<any>).map(GetWorldMatureResponseDataStepsFromJSON)),
    'ageCheck': GetWorldMatureResponseDataAgeCheckFromJSON(json['ageCheck']),
    'restricted': json['restricted'],
    'region': json['region'],
  };
}

export function GetWorldMatureResponseDataToJSON(value?: GetWorldMatureResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'showMature': value.showMature,
    'steps': ((value.steps as Array<any>).map(GetWorldMatureResponseDataStepsToJSON)),
    'ageCheck': GetWorldMatureResponseDataAgeCheckToJSON(value.ageCheck),
    'restricted': value.restricted,
    'region': value.region,
  };
}

