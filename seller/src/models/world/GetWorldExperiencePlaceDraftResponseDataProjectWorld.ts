import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp,
  GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSON,
  GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSONTyped,
  GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpToJSON,
} from './GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp.ts';

export interface GetWorldExperiencePlaceDraftResponseDataProjectWorld {
  name: string;
  maxPlayers?: number | null;
  tickRate?: number | null;
  http?: GetWorldExperiencePlaceDraftResponseDataProjectWorldHttp | null;
  /**
   * Client scripts (03 §3.2): "required" (default when the place has LocalScripts) keeps out a
   * client that cannot run them (the native app, for now); "optional" lets it play without them.
   */
  clientScripts?: GetWorldExperiencePlaceDraftResponseDataProjectWorldClientScriptsEnum;
}

export enum GetWorldExperiencePlaceDraftResponseDataProjectWorldClientScriptsEnum {
  Optional = 'optional',
  Required = 'required'
}

export function GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSON(json: any): GetWorldExperiencePlaceDraftResponseDataProjectWorld {
  return GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceDraftResponseDataProjectWorldFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponseDataProjectWorld {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'maxPlayers': !exists(json, 'maxPlayers') ? undefined : json['maxPlayers'],
    'tickRate': !exists(json, 'tickRate') ? undefined : json['tickRate'],
    'http': !exists(json, 'http') ? undefined : GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpFromJSON(json['http']),
    'clientScripts': !exists(json, 'clientScripts') ? undefined : json['clientScripts'],
  };
}

export function GetWorldExperiencePlaceDraftResponseDataProjectWorldToJSON(value?: GetWorldExperiencePlaceDraftResponseDataProjectWorld | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'maxPlayers': value.maxPlayers,
    'tickRate': value.tickRate,
    'http': GetWorldExperiencePlaceDraftResponseDataProjectWorldHttpToJSON(value.http),
    'clientScripts': value.clientScripts,
  };
}

