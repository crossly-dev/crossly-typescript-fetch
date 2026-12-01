import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontResponseDataSocialLinks {
  facebook?: string | null;
  website?: string | null;
  x?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  youtube?: string | null;
  pinterest?: string | null;
}

export function GetStorefrontResponseDataSocialLinksFromJSON(json: any): GetStorefrontResponseDataSocialLinks {
  return GetStorefrontResponseDataSocialLinksFromJSONTyped(json, false);
}

export function GetStorefrontResponseDataSocialLinksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponseDataSocialLinks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'facebook': !exists(json, 'facebook') ? undefined : json['facebook'],
    'website': !exists(json, 'website') ? undefined : json['website'],
    'x': !exists(json, 'x') ? undefined : json['x'],
    'instagram': !exists(json, 'instagram') ? undefined : json['instagram'],
    'tiktok': !exists(json, 'tiktok') ? undefined : json['tiktok'],
    'youtube': !exists(json, 'youtube') ? undefined : json['youtube'],
    'pinterest': !exists(json, 'pinterest') ? undefined : json['pinterest'],
  };
}

export function GetStorefrontResponseDataSocialLinksToJSON(value?: GetStorefrontResponseDataSocialLinks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'facebook': value.facebook,
    'website': value.website,
    'x': value.x,
    'instagram': value.instagram,
    'tiktok': value.tiktok,
    'youtube': value.youtube,
    'pinterest': value.pinterest,
  };
}

