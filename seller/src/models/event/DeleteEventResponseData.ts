import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteEventResponseDataEvent,
  DeleteEventResponseDataEventFromJSON,
  DeleteEventResponseDataEventFromJSONTyped,
  DeleteEventResponseDataEventToJSON,
} from './DeleteEventResponseDataEvent.ts';

export interface DeleteEventResponseData {
  deleted: boolean;
  event?: DeleteEventResponseDataEvent | null;
}

export function DeleteEventResponseDataFromJSON(json: any): DeleteEventResponseData {
  return DeleteEventResponseDataFromJSONTyped(json, false);
}

export function DeleteEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteEventResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
    'event': !exists(json, 'event') ? undefined : DeleteEventResponseDataEventFromJSON(json['event']),
  };
}

export function DeleteEventResponseDataToJSON(value?: DeleteEventResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
    'event': DeleteEventResponseDataEventToJSON(value.event),
  };
}

