import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventEventsItem,
  ListDetectedEventEventsItemFromJSON,
  ListDetectedEventEventsItemFromJSONTyped,
  ListDetectedEventEventsItemToJSON,
} from './ListDetectedEventEventsItem.ts';

export interface GetDetectedEventEventResponse {
  data: ListDetectedEventEventsItem;
}

export function GetDetectedEventEventResponseFromJSON(json: any): GetDetectedEventEventResponse {
  return GetDetectedEventEventResponseFromJSONTyped(json, false);
}

export function GetDetectedEventEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListDetectedEventEventsItemFromJSON(json['data']),
  };
}

export function GetDetectedEventEventResponseToJSON(value?: GetDetectedEventEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListDetectedEventEventsItemToJSON(value.data),
  };
}

