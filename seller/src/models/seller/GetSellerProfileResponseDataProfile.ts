import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataProfile {
  username: string;
  displayName?: string | null;
  /**
   * Still the generated default — the storefront nudge asks about it.
   */
  displayNameAuto: boolean;
  bio?: string | null;
  tagline?: string | null;
  bannerImageUrl?: string | null;
  avatarUrl?: string | null;
  accentColor: string;
  showStats: boolean;
  showInventory: boolean;
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
  youtubeUrl?: string | null;
  websiteUrl?: string | null;
  totalItemsSold?: number | null;
  totalRevenueCents?: number | null;
  avgResponseTimeHours?: number | null;
  isVerified: boolean;
  isPublic: boolean;
  memberSince: Date;
  vacationMode: boolean;
  vacationMessage?: string | null;
  vacationUntil?: Date | null;
}

export function GetSellerProfileResponseDataProfileFromJSON(json: any): GetSellerProfileResponseDataProfile {
  return GetSellerProfileResponseDataProfileFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataProfile {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': json['username'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'displayNameAuto': json['displayNameAuto'],
    'bio': !exists(json, 'bio') ? undefined : json['bio'],
    'tagline': !exists(json, 'tagline') ? undefined : json['tagline'],
    'bannerImageUrl': !exists(json, 'bannerImageUrl') ? undefined : json['bannerImageUrl'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'accentColor': json['accentColor'],
    'showStats': json['showStats'],
    'showInventory': json['showInventory'],
    'instagramUrl': !exists(json, 'instagramUrl') ? undefined : json['instagramUrl'],
    'tiktokUrl': !exists(json, 'tiktokUrl') ? undefined : json['tiktokUrl'],
    'youtubeUrl': !exists(json, 'youtubeUrl') ? undefined : json['youtubeUrl'],
    'websiteUrl': !exists(json, 'websiteUrl') ? undefined : json['websiteUrl'],
    'totalItemsSold': !exists(json, 'totalItemsSold') ? undefined : json['totalItemsSold'],
    'totalRevenueCents': !exists(json, 'totalRevenueCents') ? undefined : json['totalRevenueCents'],
    'avgResponseTimeHours': !exists(json, 'avgResponseTimeHours') ? undefined : json['avgResponseTimeHours'],
    'isVerified': json['isVerified'],
    'isPublic': json['isPublic'],
    'memberSince': (new Date(json['memberSince'])),
    'vacationMode': json['vacationMode'],
    'vacationMessage': !exists(json, 'vacationMessage') ? undefined : json['vacationMessage'],
    'vacationUntil': !exists(json, 'vacationUntil') ? undefined : (json['vacationUntil'] === null ? null : new Date(json['vacationUntil'])),
  };
}

export function GetSellerProfileResponseDataProfileToJSON(value?: GetSellerProfileResponseDataProfile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'displayName': value.displayName,
    'displayNameAuto': value.displayNameAuto,
    'bio': value.bio,
    'tagline': value.tagline,
    'bannerImageUrl': value.bannerImageUrl,
    'avatarUrl': value.avatarUrl,
    'accentColor': value.accentColor,
    'showStats': value.showStats,
    'showInventory': value.showInventory,
    'instagramUrl': value.instagramUrl,
    'tiktokUrl': value.tiktokUrl,
    'youtubeUrl': value.youtubeUrl,
    'websiteUrl': value.websiteUrl,
    'totalItemsSold': value.totalItemsSold,
    'totalRevenueCents': value.totalRevenueCents,
    'avgResponseTimeHours': value.avgResponseTimeHours,
    'isVerified': value.isVerified,
    'isPublic': value.isPublic,
    'memberSince': (value.memberSince.toISOString()),
    'vacationMode': value.vacationMode,
    'vacationMessage': value.vacationMessage,
    'vacationUntil': value.vacationUntil === undefined ? undefined : (value.vacationUntil === null ? null : value.vacationUntil.toISOString()),
  };
}

