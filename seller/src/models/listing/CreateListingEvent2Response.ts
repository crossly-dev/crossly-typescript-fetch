import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingEventResponse,
  CreateListingEventResponseFromJSON,
  CreateListingEventResponseFromJSONTyped,
  CreateListingEventResponseToJSON,
} from './CreateListingEventResponse.ts';

export interface CreateListingEvent2Response {
  data: Array<CreateListingEventResponse>;
}

export function CreateListingEvent2ResponseFromJSON(json: any): CreateListingEvent2Response {
  return CreateListingEvent2ResponseFromJSONTyped(json, false);
}

export function CreateListingEvent2ResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEvent2Response {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateListingEventResponseFromJSON)),
  };
}

export function CreateListingEvent2ResponseToJSON(value?: CreateListingEvent2Response | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateListingEventResponseToJSON)),
  };
}

