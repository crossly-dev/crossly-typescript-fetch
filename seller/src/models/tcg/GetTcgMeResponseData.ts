import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgDeckResponseData,
  CreateTcgDeckResponseDataFromJSON,
  CreateTcgDeckResponseDataFromJSONTyped,
  CreateTcgDeckResponseDataToJSON,
} from './CreateTcgDeckResponseData.ts';
import {
  GetTcgMeResponseDataPacks,
  GetTcgMeResponseDataPacksFromJSON,
  GetTcgMeResponseDataPacksFromJSONTyped,
  GetTcgMeResponseDataPacksToJSON,
} from './GetTcgMeResponseDataPacks.ts';

export interface GetTcgMeResponseData {
  starter?: string | null;
  collection: { [key: string]: any; };
  decks: Array<CreateTcgDeckResponseData>;
  packs: Array<GetTcgMeResponseDataPacks>;
}

export function GetTcgMeResponseDataFromJSON(json: any): GetTcgMeResponseData {
  return GetTcgMeResponseDataFromJSONTyped(json, false);
}

export function GetTcgMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'starter': !exists(json, 'starter') ? undefined : json['starter'],
    'collection': json['collection'],
    'decks': ((json['decks'] as Array<any>).map(CreateTcgDeckResponseDataFromJSON)),
    'packs': ((json['packs'] as Array<any>).map(GetTcgMeResponseDataPacksFromJSON)),
  };
}

export function GetTcgMeResponseDataToJSON(value?: GetTcgMeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'starter': value.starter,
    'collection': value.collection,
    'decks': ((value.decks as Array<any>).map(CreateTcgDeckResponseDataToJSON)),
    'packs': ((value.packs as Array<any>).map(GetTcgMeResponseDataPacksToJSON)),
  };
}

