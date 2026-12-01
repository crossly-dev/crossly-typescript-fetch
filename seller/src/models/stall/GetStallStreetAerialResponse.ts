import { exists, mapValues } from '../../runtime.ts';
import {
  GetStallStreetAerialResponseDays,
  GetStallStreetAerialResponseDaysFromJSON,
  GetStallStreetAerialResponseDaysFromJSONTyped,
  GetStallStreetAerialResponseDaysToJSON,
} from './GetStallStreetAerialResponseDays.ts';
import {
  GetStallStreetAerialResponseEvents,
  GetStallStreetAerialResponseEventsFromJSON,
  GetStallStreetAerialResponseEventsFromJSONTyped,
  GetStallStreetAerialResponseEventsToJSON,
} from './GetStallStreetAerialResponseEvents.ts';
import {
  GetStallStreetAerialResponseLinks,
  GetStallStreetAerialResponseLinksFromJSON,
  GetStallStreetAerialResponseLinksFromJSONTyped,
  GetStallStreetAerialResponseLinksToJSON,
} from './GetStallStreetAerialResponseLinks.ts';
import {
  GetStallStreetAerialResponseStreet,
  GetStallStreetAerialResponseStreetFromJSON,
  GetStallStreetAerialResponseStreetFromJSONTyped,
  GetStallStreetAerialResponseStreetToJSON,
} from './GetStallStreetAerialResponseStreet.ts';

export interface GetStallStreetAerialResponse {
  street: GetStallStreetAerialResponseStreet;
  from: string;
  days: Array<GetStallStreetAerialResponseDays>;
  events: Array<GetStallStreetAerialResponseEvents>;
  layouts: { [key: string]: any; };
  links: GetStallStreetAerialResponseLinks;
}

export function GetStallStreetAerialResponseFromJSON(json: any): GetStallStreetAerialResponse {
  return GetStallStreetAerialResponseFromJSONTyped(json, false);
}

export function GetStallStreetAerialResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallStreetAerialResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'street': GetStallStreetAerialResponseStreetFromJSON(json['street']),
    'from': json['from'],
    'days': ((json['days'] as Array<any>).map(GetStallStreetAerialResponseDaysFromJSON)),
    'events': ((json['events'] as Array<any>).map(GetStallStreetAerialResponseEventsFromJSON)),
    'layouts': json['layouts'],
    'links': GetStallStreetAerialResponseLinksFromJSON(json['links']),
  };
}

export function GetStallStreetAerialResponseToJSON(value?: GetStallStreetAerialResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'street': GetStallStreetAerialResponseStreetToJSON(value.street),
    'from': value.from,
    'days': ((value.days as Array<any>).map(GetStallStreetAerialResponseDaysToJSON)),
    'events': ((value.events as Array<any>).map(GetStallStreetAerialResponseEventsToJSON)),
    'layouts': value.layouts,
    'links': GetStallStreetAerialResponseLinksToJSON(value.links),
  };
}

