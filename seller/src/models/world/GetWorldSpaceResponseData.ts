import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSpaceResponseDataEvents,
  GetWorldSpaceResponseDataEventsFromJSON,
  GetWorldSpaceResponseDataEventsFromJSONTyped,
  GetWorldSpaceResponseDataEventsToJSON,
} from './GetWorldSpaceResponseDataEvents.ts';
import {
  GetWorldSpaceResponseDataLayout,
  GetWorldSpaceResponseDataLayoutFromJSON,
  GetWorldSpaceResponseDataLayoutFromJSONTyped,
  GetWorldSpaceResponseDataLayoutToJSON,
} from './GetWorldSpaceResponseDataLayout.ts';
import {
  GetWorldSpaceResponseDataShowcase,
  GetWorldSpaceResponseDataShowcaseFromJSON,
  GetWorldSpaceResponseDataShowcaseFromJSONTyped,
  GetWorldSpaceResponseDataShowcaseToJSON,
} from './GetWorldSpaceResponseDataShowcase.ts';
import {
  GetWorldSpaceResponseDataYou,
  GetWorldSpaceResponseDataYouFromJSON,
  GetWorldSpaceResponseDataYouFromJSONTyped,
  GetWorldSpaceResponseDataYouToJSON,
} from './GetWorldSpaceResponseDataYou.ts';
import {
  UserIdName,
  UserIdNameFromJSON,
  UserIdNameFromJSONTyped,
  UserIdNameToJSON,
} from '../common/UserIdName.ts';

export interface GetWorldSpaceResponseData {
  id: string;
  slug: string;
  name: string;
  venue: GetWorldSpaceResponseDataVenueEnum;
  membership: string;
  about?: string | null;
  host: UserIdName;
  members: number;
  /**
   * People in the Space right now, every copy together.
   */
  here: number;
  presenceSlug: string;
  layout: GetWorldSpaceResponseDataLayout;
  events: Array<GetWorldSpaceResponseDataEvents>;
  you?: GetWorldSpaceResponseDataYou | null;
  /**
   * The host's items for sale (their public shop), stood on the plinths and shelves.
   */
  showcase: Array<GetWorldSpaceResponseDataShowcase>;
}

export enum GetWorldSpaceResponseDataVenueEnum {
  Stage = 'stage',
  Gallery = 'gallery',
  CardClub = 'card_club',
  SneakerMeet = 'sneaker_meet',
  VintageMarket = 'vintage_market',
  Clubhouse = 'clubhouse'
}

export function GetWorldSpaceResponseDataFromJSON(json: any): GetWorldSpaceResponseData {
  return GetWorldSpaceResponseDataFromJSONTyped(json, false);
}

export function GetWorldSpaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'venue': json['venue'],
    'membership': json['membership'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'host': UserIdNameFromJSON(json['host']),
    'members': json['members'],
    'here': json['here'],
    'presenceSlug': json['presenceSlug'],
    'layout': GetWorldSpaceResponseDataLayoutFromJSON(json['layout']),
    'events': ((json['events'] as Array<any>).map(GetWorldSpaceResponseDataEventsFromJSON)),
    'you': !exists(json, 'you') ? undefined : GetWorldSpaceResponseDataYouFromJSON(json['you']),
    'showcase': ((json['showcase'] as Array<any>).map(GetWorldSpaceResponseDataShowcaseFromJSON)),
  };
}

export function GetWorldSpaceResponseDataToJSON(value?: GetWorldSpaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
    'venue': value.venue,
    'membership': value.membership,
    'about': value.about,
    'host': UserIdNameToJSON(value.host),
    'members': value.members,
    'here': value.here,
    'presenceSlug': value.presenceSlug,
    'layout': GetWorldSpaceResponseDataLayoutToJSON(value.layout),
    'events': ((value.events as Array<any>).map(GetWorldSpaceResponseDataEventsToJSON)),
    'you': GetWorldSpaceResponseDataYouToJSON(value.you),
    'showcase': ((value.showcase as Array<any>).map(GetWorldSpaceResponseDataShowcaseToJSON)),
  };
}

