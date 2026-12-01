import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityOutcomeResponseDataByKind,
  GetAutomationActivityOutcomeResponseDataByKindFromJSON,
  GetAutomationActivityOutcomeResponseDataByKindFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataByKindToJSON,
} from './GetAutomationActivityOutcomeResponseDataByKind.ts';
import {
  GetAutomationActivityOutcomeResponseDataLift,
  GetAutomationActivityOutcomeResponseDataLiftFromJSON,
  GetAutomationActivityOutcomeResponseDataLiftFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataLiftToJSON,
} from './GetAutomationActivityOutcomeResponseDataLift.ts';
import {
  GetAutomationActivityOutcomeResponseDataTreated,
  GetAutomationActivityOutcomeResponseDataTreatedFromJSON,
  GetAutomationActivityOutcomeResponseDataTreatedFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataTreatedToJSON,
} from './GetAutomationActivityOutcomeResponseDataTreated.ts';
import {
  GetAutomationActivityOutcomeResponseDataUntreated,
  GetAutomationActivityOutcomeResponseDataUntreatedFromJSON,
  GetAutomationActivityOutcomeResponseDataUntreatedFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataUntreatedToJSON,
} from './GetAutomationActivityOutcomeResponseDataUntreated.ts';

export interface GetAutomationActivityOutcomeResponseData {
  range: GetAutomationActivityOutcomeResponseDataRangeEnum;
  since: string;
  until: string;
  windowHours: number;
  treated: GetAutomationActivityOutcomeResponseDataTreated;
  byKind: Array<GetAutomationActivityOutcomeResponseDataByKind>;
  untreated: GetAutomationActivityOutcomeResponseDataUntreated;
  lift: GetAutomationActivityOutcomeResponseDataLift;
}

export enum GetAutomationActivityOutcomeResponseDataRangeEnum {
  _24h = '24h',
  _7d = '7d',
  _30d = '30d'
}

export function GetAutomationActivityOutcomeResponseDataFromJSON(json: any): GetAutomationActivityOutcomeResponseData {
  return GetAutomationActivityOutcomeResponseDataFromJSONTyped(json, false);
}

export function GetAutomationActivityOutcomeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'range': json['range'],
    'since': json['since'],
    'until': json['until'],
    'windowHours': json['windowHours'],
    'treated': GetAutomationActivityOutcomeResponseDataTreatedFromJSON(json['treated']),
    'byKind': ((json['byKind'] as Array<any>).map(GetAutomationActivityOutcomeResponseDataByKindFromJSON)),
    'untreated': GetAutomationActivityOutcomeResponseDataUntreatedFromJSON(json['untreated']),
    'lift': GetAutomationActivityOutcomeResponseDataLiftFromJSON(json['lift']),
  };
}

export function GetAutomationActivityOutcomeResponseDataToJSON(value?: GetAutomationActivityOutcomeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'range': value.range,
    'since': value.since,
    'until': value.until,
    'windowHours': value.windowHours,
    'treated': GetAutomationActivityOutcomeResponseDataTreatedToJSON(value.treated),
    'byKind': ((value.byKind as Array<any>).map(GetAutomationActivityOutcomeResponseDataByKindToJSON)),
    'untreated': GetAutomationActivityOutcomeResponseDataUntreatedToJSON(value.untreated),
    'lift': GetAutomationActivityOutcomeResponseDataLiftToJSON(value.lift),
  };
}

