import { exists, mapValues } from '../../runtime.ts';
import {
  GetGradingWorthResponseWorth,
  GetGradingWorthResponseWorthFromJSON,
  GetGradingWorthResponseWorthFromJSONTyped,
  GetGradingWorthResponseWorthToJSON,
} from './GetGradingWorthResponseWorth.ts';

export interface GetGradingWorthResponse {
  worth: GetGradingWorthResponseWorth;
}

export function GetGradingWorthResponseFromJSON(json: any): GetGradingWorthResponse {
  return GetGradingWorthResponseFromJSONTyped(json, false);
}

export function GetGradingWorthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingWorthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'worth': GetGradingWorthResponseWorthFromJSON(json['worth']),
  };
}

export function GetGradingWorthResponseToJSON(value?: GetGradingWorthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'worth': GetGradingWorthResponseWorthToJSON(value.worth),
  };
}

