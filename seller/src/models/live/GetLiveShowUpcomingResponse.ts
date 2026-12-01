import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveShowUpcomingResponseData,
  GetLiveShowUpcomingResponseDataFromJSON,
  GetLiveShowUpcomingResponseDataFromJSONTyped,
  GetLiveShowUpcomingResponseDataToJSON,
} from './GetLiveShowUpcomingResponseData.ts';
import {
  GetLiveShowUpcomingResponseWhatnot,
  GetLiveShowUpcomingResponseWhatnotFromJSON,
  GetLiveShowUpcomingResponseWhatnotFromJSONTyped,
  GetLiveShowUpcomingResponseWhatnotToJSON,
} from './GetLiveShowUpcomingResponseWhatnot.ts';

export interface GetLiveShowUpcomingResponse {
  whatnot?: GetLiveShowUpcomingResponseWhatnot | null;
  data: Array<GetLiveShowUpcomingResponseData>;
}

export function GetLiveShowUpcomingResponseFromJSON(json: any): GetLiveShowUpcomingResponse {
  return GetLiveShowUpcomingResponseFromJSONTyped(json, false);
}

export function GetLiveShowUpcomingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveShowUpcomingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'whatnot': !exists(json, 'whatnot') ? undefined : GetLiveShowUpcomingResponseWhatnotFromJSON(json['whatnot']),
    'data': ((json['data'] as Array<any>).map(GetLiveShowUpcomingResponseDataFromJSON)),
  };
}

export function GetLiveShowUpcomingResponseToJSON(value?: GetLiveShowUpcomingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'whatnot': GetLiveShowUpcomingResponseWhatnotToJSON(value.whatnot),
    'data': ((value.data as Array<any>).map(GetLiveShowUpcomingResponseDataToJSON)),
  };
}

