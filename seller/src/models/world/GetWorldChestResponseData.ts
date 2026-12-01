import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldChestResponseDataMine,
  GetWorldChestResponseDataMineFromJSON,
  GetWorldChestResponseDataMineFromJSONTyped,
  GetWorldChestResponseDataMineToJSON,
} from './GetWorldChestResponseDataMine.ts';

export interface GetWorldChestResponseData {
  window: number;
  spot: Array<number>;
  endsAt: string;
  mine?: GetWorldChestResponseDataMine | null;
}

export function GetWorldChestResponseDataFromJSON(json: any): GetWorldChestResponseData {
  return GetWorldChestResponseDataFromJSONTyped(json, false);
}

export function GetWorldChestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldChestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'window': json['window'],
    'spot': json['spot'],
    'endsAt': json['endsAt'],
    'mine': !exists(json, 'mine') ? undefined : GetWorldChestResponseDataMineFromJSON(json['mine']),
  };
}

export function GetWorldChestResponseDataToJSON(value?: GetWorldChestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'window': value.window,
    'spot': value.spot,
    'endsAt': value.endsAt,
    'mine': GetWorldChestResponseDataMineToJSON(value.mine),
  };
}

