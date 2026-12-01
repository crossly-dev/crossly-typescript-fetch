import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldMarketItemStreet {
  slug: string;
  name: string;
  theme?: string | null;
}

export function ListWorldMarketItemStreetFromJSON(json: any): ListWorldMarketItemStreet {
  return ListWorldMarketItemStreetFromJSONTyped(json, false);
}

export function ListWorldMarketItemStreetFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMarketItemStreet {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
  };
}

export function ListWorldMarketItemStreetToJSON(value?: ListWorldMarketItemStreet | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'theme': value.theme,
  };
}

