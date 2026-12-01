import { exists, mapValues } from '../../runtime.ts';
export interface GetStallStreetAerialResponseStreet {
  slug: string;
  name: string;
  platform: boolean;
  span: number;
}

export function GetStallStreetAerialResponseStreetFromJSON(json: any): GetStallStreetAerialResponseStreet {
  return GetStallStreetAerialResponseStreetFromJSONTyped(json, false);
}

export function GetStallStreetAerialResponseStreetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallStreetAerialResponseStreet {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'platform': json['platform'],
    'span': json['span'],
  };
}

export function GetStallStreetAerialResponseStreetToJSON(value?: GetStallStreetAerialResponseStreet | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'platform': value.platform,
    'span': value.span,
  };
}

