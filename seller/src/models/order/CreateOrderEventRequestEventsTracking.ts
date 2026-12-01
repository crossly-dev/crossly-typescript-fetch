import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderEventRequestEventsTracking {
  number: string;
  carrier?: string;
}

export function CreateOrderEventRequestEventsTrackingFromJSON(json: any): CreateOrderEventRequestEventsTracking {
  return CreateOrderEventRequestEventsTrackingFromJSONTyped(json, false);
}

export function CreateOrderEventRequestEventsTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderEventRequestEventsTracking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
  };
}

export function CreateOrderEventRequestEventsTrackingToJSON(value?: CreateOrderEventRequestEventsTracking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'carrier': value.carrier,
  };
}

