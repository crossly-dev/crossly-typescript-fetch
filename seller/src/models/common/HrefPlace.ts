import { exists, mapValues } from '../../runtime.ts';
export interface HrefPlace {
  href: string;
  place?: string | null;
}

export function HrefPlaceFromJSON(json: any): HrefPlace {
  return HrefPlaceFromJSONTyped(json, false);
}

export function HrefPlaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): HrefPlace {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'href': json['href'],
    'place': !exists(json, 'place') ? undefined : json['place'],
  };
}

export function HrefPlaceToJSON(value?: HrefPlace | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'href': value.href,
    'place': value.place,
  };
}

