import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldKiteResponseDataMine,
  GetWorldKiteResponseDataMineFromJSON,
  GetWorldKiteResponseDataMineFromJSONTyped,
  GetWorldKiteResponseDataMineToJSON,
} from './GetWorldKiteResponseDataMine.ts';

export interface GetWorldKiteResponseData {
  day: string;
  today: number;
  mine?: GetWorldKiteResponseDataMine | null;
}

export function GetWorldKiteResponseDataFromJSON(json: any): GetWorldKiteResponseData {
  return GetWorldKiteResponseDataFromJSONTyped(json, false);
}

export function GetWorldKiteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldKiteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'today': json['today'],
    'mine': !exists(json, 'mine') ? undefined : GetWorldKiteResponseDataMineFromJSON(json['mine']),
  };
}

export function GetWorldKiteResponseDataToJSON(value?: GetWorldKiteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'today': value.today,
    'mine': GetWorldKiteResponseDataMineToJSON(value.mine),
  };
}

