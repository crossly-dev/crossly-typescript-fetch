import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceRequest {
  slug: string;
  name: string;
  venue: CreateWorldSpaceRequestVenueEnum;
  membership?: CreateWorldSpaceRequestMembershipEnum;
  about?: string;
}

export enum CreateWorldSpaceRequestVenueEnum {
  Stage = 'stage',
  Gallery = 'gallery',
  CardClub = 'card_club',
  SneakerMeet = 'sneaker_meet',
  VintageMarket = 'vintage_market',
  Clubhouse = 'clubhouse'
}/**
*/
export enum CreateWorldSpaceRequestMembershipEnum {
  Open = 'open',
  Request = 'request',
  Invite = 'invite'
}

export function CreateWorldSpaceRequestFromJSON(json: any): CreateWorldSpaceRequest {
  return CreateWorldSpaceRequestFromJSONTyped(json, false);
}

export function CreateWorldSpaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'venue': json['venue'],
    'membership': !exists(json, 'membership') ? undefined : json['membership'],
    'about': !exists(json, 'about') ? undefined : json['about'],
  };
}

export function CreateWorldSpaceRequestToJSON(value?: CreateWorldSpaceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'venue': value.venue,
    'membership': value.membership,
    'about': value.about,
  };
}

