import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontBrandKitResponseDataKitColors {
  primary?: string | null;
  paper?: string | null;
  accent?: string | null;
  ink?: string | null;
}

export function GetStorefrontBrandKitResponseDataKitColorsFromJSON(json: any): GetStorefrontBrandKitResponseDataKitColors {
  return GetStorefrontBrandKitResponseDataKitColorsFromJSONTyped(json, false);
}

export function GetStorefrontBrandKitResponseDataKitColorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponseDataKitColors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'primary': !exists(json, 'primary') ? undefined : json['primary'],
    'paper': !exists(json, 'paper') ? undefined : json['paper'],
    'accent': !exists(json, 'accent') ? undefined : json['accent'],
    'ink': !exists(json, 'ink') ? undefined : json['ink'],
  };
}

export function GetStorefrontBrandKitResponseDataKitColorsToJSON(value?: GetStorefrontBrandKitResponseDataKitColors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'primary': value.primary,
    'paper': value.paper,
    'accent': value.accent,
    'ink': value.ink,
  };
}

