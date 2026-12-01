import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWorldLoungeResponseYou,
  GetVaultMarketWorldLoungeResponseYouFromJSON,
  GetVaultMarketWorldLoungeResponseYouFromJSONTyped,
  GetVaultMarketWorldLoungeResponseYouToJSON,
} from './GetVaultMarketWorldLoungeResponseYou.ts';

export interface GetVaultMarketWorldLoungeResponse {
  slug: string;
  name: string;
  tagline: string;
  requirement: string;
  minValueCents: number;
  minUnits: number;
  worldHref: string;
  signedIn: boolean;
  allowed: boolean;
  by?: GetVaultMarketWorldLoungeResponseByEnum;
  text: string;
  you?: GetVaultMarketWorldLoungeResponseYou | null;
  note: string;
}

export enum GetVaultMarketWorldLoungeResponseByEnum {
  valueOption = 'value',
  units = 'units'
}

export function GetVaultMarketWorldLoungeResponseFromJSON(json: any): GetVaultMarketWorldLoungeResponse {
  return GetVaultMarketWorldLoungeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWorldLoungeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldLoungeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'tagline': json['tagline'],
    'requirement': json['requirement'],
    'minValueCents': json['minValueCents'],
    'minUnits': json['minUnits'],
    'worldHref': json['worldHref'],
    'signedIn': json['signedIn'],
    'allowed': json['allowed'],
    'by': !exists(json, 'by') ? undefined : json['by'],
    'text': json['text'],
    'you': !exists(json, 'you') ? undefined : GetVaultMarketWorldLoungeResponseYouFromJSON(json['you']),
    'note': json['note'],
  };
}

export function GetVaultMarketWorldLoungeResponseToJSON(value?: GetVaultMarketWorldLoungeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'tagline': value.tagline,
    'requirement': value.requirement,
    'minValueCents': value.minValueCents,
    'minUnits': value.minUnits,
    'worldHref': value.worldHref,
    'signedIn': value.signedIn,
    'allowed': value.allowed,
    'by': value.by,
    'text': value.text,
    'you': GetVaultMarketWorldLoungeResponseYouToJSON(value.you),
    'note': value.note,
  };
}

