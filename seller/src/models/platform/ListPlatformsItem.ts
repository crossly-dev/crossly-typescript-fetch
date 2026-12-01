import { exists, mapValues } from '../../runtime.ts';
import {
  ListPlatformsItemChips,
  ListPlatformsItemChipsFromJSON,
  ListPlatformsItemChipsFromJSONTyped,
  ListPlatformsItemChipsToJSON,
} from './ListPlatformsItemChips.ts';

export interface ListPlatformsItem {
  id: string;
  name: string;
  track: ListPlatformsItemTrackEnum;
  availability: ListPlatformsItemAvailabilityEnum;
  action: string;
  chips: Array<ListPlatformsItemChips>;
  multiAccount: boolean;
  ownApp?: string | null;
  connectFlow: ListPlatformsItemConnectFlowEnum;
}

export enum ListPlatformsItemTrackEnum {
  Api = 'api',
  Cookie = 'cookie'
}/**
*/
export enum ListPlatformsItemAvailabilityEnum {
  Connect = 'connect',
  OwnApp = 'own_app',
  ComingSoon = 'coming_soon'
}/**
*/
export enum ListPlatformsItemConnectFlowEnum {
  Cookie = 'cookie',
  Oauth = 'oauth',
  Credentials = 'credentials',
  Dialog = 'dialog'
}

export function ListPlatformsItemFromJSON(json: any): ListPlatformsItem {
  return ListPlatformsItemFromJSONTyped(json, false);
}

export function ListPlatformsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPlatformsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'track': json['track'],
    'availability': json['availability'],
    'action': json['action'],
    'chips': ((json['chips'] as Array<any>).map(ListPlatformsItemChipsFromJSON)),
    'multiAccount': json['multiAccount'],
    'ownApp': !exists(json, 'ownApp') ? undefined : json['ownApp'],
    'connectFlow': json['connectFlow'],
  };
}

export function ListPlatformsItemToJSON(value?: ListPlatformsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'track': value.track,
    'availability': value.availability,
    'action': value.action,
    'chips': ((value.chips as Array<any>).map(ListPlatformsItemChipsToJSON)),
    'multiAccount': value.multiAccount,
    'ownApp': value.ownApp,
    'connectFlow': value.connectFlow,
  };
}

