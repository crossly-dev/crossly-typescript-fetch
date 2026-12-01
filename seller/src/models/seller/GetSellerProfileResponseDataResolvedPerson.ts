import { exists, mapValues } from '../../runtime.ts';
import {
  GetSellerProfileResponseDataResolvedPersonVacation,
  GetSellerProfileResponseDataResolvedPersonVacationFromJSON,
  GetSellerProfileResponseDataResolvedPersonVacationFromJSONTyped,
  GetSellerProfileResponseDataResolvedPersonVacationToJSON,
} from './GetSellerProfileResponseDataResolvedPersonVacation.ts';

export interface GetSellerProfileResponseDataResolvedPerson {
  handle: string;
  displayName: string;
  avatarUrl?: string | null;
  bannerUrl?: string | null;
  bio?: string | null;
  tagline?: string | null;
  memberSince?: string | null;
  isVerified: boolean;
  vacation: GetSellerProfileResponseDataResolvedPersonVacation;
}

export function GetSellerProfileResponseDataResolvedPersonFromJSON(json: any): GetSellerProfileResponseDataResolvedPerson {
  return GetSellerProfileResponseDataResolvedPersonFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedPerson {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'displayName': json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'bio': !exists(json, 'bio') ? undefined : json['bio'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'memberSince': !exists(json, 'memberSince') ? undefined : json['memberSince'],
    'isVerified': json['isVerified'],
    'vacation': GetSellerProfileResponseDataResolvedPersonVacationFromJSON(json['vacation']),
  };
}

export function GetSellerProfileResponseDataResolvedPersonToJSON(value?: GetSellerProfileResponseDataResolvedPerson | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'bannerUrl': value.bannerUrl,
    'bio': value.bio,
    'tagline': value.tagline,
    'memberSince': value.memberSince,
    'isVerified': value.isVerified,
    'vacation': GetSellerProfileResponseDataResolvedPersonVacationToJSON(value.vacation),
  };
}

