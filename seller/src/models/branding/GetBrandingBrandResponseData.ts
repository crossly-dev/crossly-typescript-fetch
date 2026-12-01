import { exists, mapValues } from '../../runtime.ts';
import {
  LabelUrl,
  LabelUrlFromJSON,
  LabelUrlFromJSONTyped,
  LabelUrlToJSON,
} from '../common/LabelUrl.ts';

export interface GetBrandingBrandResponseData {
  brandName: string;
  brandSlug?: string | null;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  story?: string | null;
  links: Array<LabelUrl>;
  /**
   * The verified badge: set by Crossly staff in the admin portal.
   */
  verifiedAt?: string | null;
}

export function GetBrandingBrandResponseDataFromJSON(json: any): GetBrandingBrandResponseData {
  return GetBrandingBrandResponseDataFromJSONTyped(json, false);
}

export function GetBrandingBrandResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brandName': json['brandName'],
    'brandSlug': !exists(json, 'brandSlug') ? undefined : json['brandSlug'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
    'story': !exists(json, 'story') ? undefined : json['story'],
    'links': ((json['links'] as Array<any>).map(LabelUrlFromJSON)),
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : json['verifiedAt'],
  };
}

export function GetBrandingBrandResponseDataToJSON(value?: GetBrandingBrandResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brandName': value.brandName,
    'brandSlug': value.brandSlug,
    'logoUrl': value.logoUrl,
    'bannerUrl': value.bannerUrl,
    'story': value.story,
    'links': ((value.links as Array<any>).map(LabelUrlToJSON)),
    'verifiedAt': value.verifiedAt,
  };
}

