import { exists, mapValues } from '../../runtime.ts';
import {
  DetectedEventEventResponseDataEvent,
  DetectedEventEventResponseDataEventFromJSON,
  DetectedEventEventResponseDataEventFromJSONTyped,
  DetectedEventEventResponseDataEventToJSON,
} from './DetectedEventEventResponseDataEvent.ts';

export interface DetectedEventEventResponseData {
  event: DetectedEventEventResponseDataEvent;
}

export function DetectedEventEventResponseDataFromJSON(json: any): DetectedEventEventResponseData {
  return DetectedEventEventResponseDataFromJSONTyped(json, false);
}

export function DetectedEventEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DetectedEventEventResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'event': DetectedEventEventResponseDataEventFromJSON(json['event']),
  };
}

export function DetectedEventEventResponseDataToJSON(value?: DetectedEventEventResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'event': DetectedEventEventResponseDataEventToJSON(value.event),
  };
}

