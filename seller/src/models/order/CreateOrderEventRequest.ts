import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderEventRequestEvents,
  CreateOrderEventRequestEventsFromJSON,
  CreateOrderEventRequestEventsFromJSONTyped,
  CreateOrderEventRequestEventsToJSON,
} from './CreateOrderEventRequestEvents.ts';

export interface CreateOrderEventRequest {
  events: Array<CreateOrderEventRequestEvents>;
}

export function CreateOrderEventRequestFromJSON(json: any): CreateOrderEventRequest {
  return CreateOrderEventRequestFromJSONTyped(json, false);
}

export function CreateOrderEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'events': ((json['events'] as Array<any>).map(CreateOrderEventRequestEventsFromJSON)),
  };
}

export function CreateOrderEventRequestToJSON(value?: CreateOrderEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'events': ((value.events as Array<any>).map(CreateOrderEventRequestEventsToJSON)),
  };
}

