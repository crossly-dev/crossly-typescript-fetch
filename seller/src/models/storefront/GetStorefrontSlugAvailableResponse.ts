import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontSlugAvailableResponse {
  slug: string;
  available: boolean;
  reason?: string | null;
}

export function GetStorefrontSlugAvailableResponseFromJSON(json: any): GetStorefrontSlugAvailableResponse {
  return GetStorefrontSlugAvailableResponseFromJSONTyped(json, false);
}

export function GetStorefrontSlugAvailableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontSlugAvailableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetStorefrontSlugAvailableResponseToJSON(value?: GetStorefrontSlugAvailableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'available': value.available,
    'reason': value.reason,
  };
}

