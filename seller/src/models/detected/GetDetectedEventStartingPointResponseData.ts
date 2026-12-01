import { exists, mapValues } from '../../runtime.ts';
export interface GetDetectedEventStartingPointResponseData {
  startingPoint: GetDetectedEventStartingPointResponseDataStartingPointEnum;
}

export enum GetDetectedEventStartingPointResponseDataStartingPointEnum {
  Custom = 'custom',
  HandsOn = 'hands_on',
  Balanced = 'balanced',
  HandsOff = 'hands_off'
}

export function GetDetectedEventStartingPointResponseDataFromJSON(json: any): GetDetectedEventStartingPointResponseData {
  return GetDetectedEventStartingPointResponseDataFromJSONTyped(json, false);
}

export function GetDetectedEventStartingPointResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventStartingPointResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startingPoint': json['startingPoint'],
  };
}

export function GetDetectedEventStartingPointResponseDataToJSON(value?: GetDetectedEventStartingPointResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startingPoint': value.startingPoint,
  };
}

