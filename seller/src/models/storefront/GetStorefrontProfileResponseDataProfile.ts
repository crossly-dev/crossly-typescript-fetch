import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontProfileResponseDataProfileAllItems,
  GetStorefrontProfileResponseDataProfileAllItemsFromJSON,
  GetStorefrontProfileResponseDataProfileAllItemsFromJSONTyped,
  GetStorefrontProfileResponseDataProfileAllItemsToJSON,
} from './GetStorefrontProfileResponseDataProfileAllItems.ts';
import {
  GetStorefrontProfileResponseDataProfileAnnouncement,
  GetStorefrontProfileResponseDataProfileAnnouncementFromJSON,
  GetStorefrontProfileResponseDataProfileAnnouncementFromJSONTyped,
  GetStorefrontProfileResponseDataProfileAnnouncementToJSON,
} from './GetStorefrontProfileResponseDataProfileAnnouncement.ts';
import {
  GetStorefrontProfileResponseDataProfileBlocks,
  GetStorefrontProfileResponseDataProfileBlocksFromJSON,
  GetStorefrontProfileResponseDataProfileBlocksFromJSONTyped,
  GetStorefrontProfileResponseDataProfileBlocksToJSON,
} from './GetStorefrontProfileResponseDataProfileBlocks.ts';
import {
  GetStorefrontProfileResponseDataProfileShelves,
  GetStorefrontProfileResponseDataProfileShelvesFromJSON,
  GetStorefrontProfileResponseDataProfileShelvesFromJSONTyped,
  GetStorefrontProfileResponseDataProfileShelvesToJSON,
} from './GetStorefrontProfileResponseDataProfileShelves.ts';

export interface GetStorefrontProfileResponseDataProfile {
  version: number;
  bannerImageUrl?: string | null;
  logoImageUrl?: string | null;
  tagline: string;
  bio: string;
  /**
   * One of PROFILE_ACCENTS: tints the banner fallback, the follow button and shelf headings only.
   */
  accent: string;
  announcement: GetStorefrontProfileResponseDataProfileAnnouncement;
  /**
   * Product shelves shown above "All items" (max 6).
   */
  shelves: Array<GetStorefrontProfileResponseDataProfileShelves>;
  /**
   * Which standard blocks show, in this order.
   */
  blocks: Array<GetStorefrontProfileResponseDataProfileBlocks>;
  allItems: GetStorefrontProfileResponseDataProfileAllItems;
  /**
   * Whether "Visit our website" links to the site (only when the site is published).
   */
  linkWebsite: boolean;
  /**
   * Load the published website's pixels (and its cookie banner) on this Crossly Shop page too. Off by default.
   */
  useSiteTracking: boolean;
}

export function GetStorefrontProfileResponseDataProfileFromJSON(json: any): GetStorefrontProfileResponseDataProfile {
  return GetStorefrontProfileResponseDataProfileFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfile {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'bannerImageUrl': !exists(json, 'bannerImageUrl') ? undefined : json['bannerImageUrl'],
    'logoImageUrl': !exists(json, 'logoImageUrl') ? undefined : json['logoImageUrl'],
    'tagline': json['tagline'],
    'bio': json['bio'],
    'accent': json['accent'],
    'announcement': GetStorefrontProfileResponseDataProfileAnnouncementFromJSON(json['announcement']),
    'shelves': ((json['shelves'] as Array<any>).map(GetStorefrontProfileResponseDataProfileShelvesFromJSON)),
    'blocks': ((json['blocks'] as Array<any>).map(GetStorefrontProfileResponseDataProfileBlocksFromJSON)),
    'allItems': GetStorefrontProfileResponseDataProfileAllItemsFromJSON(json['allItems']),
    'linkWebsite': json['linkWebsite'],
    'useSiteTracking': json['useSiteTracking'],
  };
}

export function GetStorefrontProfileResponseDataProfileToJSON(value?: GetStorefrontProfileResponseDataProfile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'bannerImageUrl': value.bannerImageUrl,
    'logoImageUrl': value.logoImageUrl,
    'tagline': value.tagline,
    'bio': value.bio,
    'accent': value.accent,
    'announcement': GetStorefrontProfileResponseDataProfileAnnouncementToJSON(value.announcement),
    'shelves': ((value.shelves as Array<any>).map(GetStorefrontProfileResponseDataProfileShelvesToJSON)),
    'blocks': ((value.blocks as Array<any>).map(GetStorefrontProfileResponseDataProfileBlocksToJSON)),
    'allItems': GetStorefrontProfileResponseDataProfileAllItemsToJSON(value.allItems),
    'linkWebsite': value.linkWebsite,
    'useSiteTracking': value.useSiteTracking,
  };
}

