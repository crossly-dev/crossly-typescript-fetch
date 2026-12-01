import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingEvent2Request {
  events: Array<any>;
}

export function CreateListingEvent2RequestFromJSON(json: any): CreateListingEvent2Request {
  return CreateListingEvent2RequestFromJSONTyped(json, false);
}

export function CreateListingEvent2RequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEvent2Request {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'events': json['events'],
  };
}

export function CreateListingEvent2RequestToJSON(value?: CreateListingEvent2Request | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'events': value.events,
  };
}

