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

export interface UpdateStorefrontProfileResponseDataProfile {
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
  shelves: Array<{ [key: string]: any; }>;
  /**
   * Which standard blocks show, in this order.
   */
  blocks: Array<{ [key: string]: any; }>;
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

export function UpdateStorefrontProfileResponseDataProfileFromJSON(json: any): UpdateStorefrontProfileResponseDataProfile {
  return UpdateStorefrontProfileResponseDataProfileFromJSONTyped(json, false);
}

export function UpdateStorefrontProfileResponseDataProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontProfileResponseDataProfile {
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
    'shelves': json['shelves'],
    'blocks': json['blocks'],
    'allItems': GetStorefrontProfileResponseDataProfileAllItemsFromJSON(json['allItems']),
    'linkWebsite': json['linkWebsite'],
    'useSiteTracking': json['useSiteTracking'],
  };
}

export function UpdateStorefrontProfileResponseDataProfileToJSON(value?: UpdateStorefrontProfileResponseDataProfile | null): any {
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
    'shelves': value.shelves,
    'blocks': value.blocks,
    'allItems': GetStorefrontProfileResponseDataProfileAllItemsToJSON(value.allItems),
    'linkWebsite': value.linkWebsite,
    'useSiteTracking': value.useSiteTracking,
  };
}

