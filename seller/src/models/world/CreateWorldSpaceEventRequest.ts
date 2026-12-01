import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceEventRequest {
  title: string;
  kind: CreateWorldSpaceEventRequestKindEnum;
  startsAt: string;
  endsAt: string;
  about?: string;
  clubOnly?: boolean;
}

export enum CreateWorldSpaceEventRequestKindEnum {
  LiveSale = 'live_sale',
  Meetup = 'meetup',
  TradeNight = 'trade_night',
  Tournament = 'tournament',
  ShowAndTell = 'show_and_tell',
  Drive = 'drive',
  SlabReveal = 'slab_reveal'
}

export function CreateWorldSpaceEventRequestFromJSON(json: any): CreateWorldSpaceEventRequest {
  return CreateWorldSpaceEventRequestFromJSONTyped(json, false);
}

export function CreateWorldSpaceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'kind': json['kind'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'clubOnly': !exists(json, 'clubOnly') ? undefined : json['clubOnly'],
  };
}

export function CreateWorldSpaceEventRequestToJSON(value?: CreateWorldSpaceEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'kind': value.kind,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'about': value.about,
    'clubOnly': value.clubOnly,
  };
}

