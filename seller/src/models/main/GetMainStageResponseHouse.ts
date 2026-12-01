import { exists, mapValues } from '../../runtime.ts';
import {
  GetMainStageResponseHouseNext,
  GetMainStageResponseHouseNextFromJSON,
  GetMainStageResponseHouseNextFromJSONTyped,
  GetMainStageResponseHouseNextToJSON,
} from './GetMainStageResponseHouseNext.ts';
import {
  GetMainStageResponseHouseNow,
  GetMainStageResponseHouseNowFromJSON,
  GetMainStageResponseHouseNowFromJSONTyped,
  GetMainStageResponseHouseNowToJSON,
} from './GetMainStageResponseHouseNow.ts';

/**
 * The house programme (house-programme.ts): what the stage shows while nobody
 * has booked it, and the blocks after. `now` is null while a booked event is live.
 */
export interface GetMainStageResponseHouse {
  now?: GetMainStageResponseHouseNow | null;
  next: Array<GetMainStageResponseHouseNext>;
}

export function GetMainStageResponseHouseFromJSON(json: any): GetMainStageResponseHouse {
  return GetMainStageResponseHouseFromJSONTyped(json, false);
}

export function GetMainStageResponseHouseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseHouse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'now': !exists(json, 'now') ? undefined : GetMainStageResponseHouseNowFromJSON(json['now']),
    'next': ((json['next'] as Array<any>).map(GetMainStageResponseHouseNextFromJSON)),
  };
}

export function GetMainStageResponseHouseToJSON(value?: GetMainStageResponseHouse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'now': GetMainStageResponseHouseNowToJSON(value.now),
    'next': ((value.next as Array<any>).map(GetMainStageResponseHouseNextToJSON)),
  };
}

