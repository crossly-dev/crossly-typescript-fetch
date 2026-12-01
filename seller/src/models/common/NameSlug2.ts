import { exists, mapValues } from '../../runtime.ts';
export interface NameSlug2 {
  name: string;
  slug: string;
}

export function NameSlug2FromJSON(json: any): NameSlug2 {
  return NameSlug2FromJSONTyped(json, false);
}

export function NameSlug2FromJSONTyped(json: any, ignoreDiscriminator: boolean): NameSlug2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'slug': json['slug'],
  };
}

export function NameSlug2ToJSON(value?: NameSlug2 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'slug': value.slug,
  };
}

