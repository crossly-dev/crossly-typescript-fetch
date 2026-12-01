import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldMarketResponseDataStreet {
  slug: string;
  name: string;
  theme?: string | null;
  plotCount: number;
  admission: string;
}

export function GetWorldMarketResponseDataStreetFromJSON(json: any): GetWorldMarketResponseDataStreet {
  return GetWorldMarketResponseDataStreetFromJSONTyped(json, false);
}

export function GetWorldMarketResponseDataStreetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataStreet {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'plotCount': json['plotCount'],
    'admission': json['admission'],
  };
}

export function GetWorldMarketResponseDataStreetToJSON(value?: GetWorldMarketResponseDataStreet | null): any {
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
    'plotCount': value.plotCount,
    'admission': value.admission,
  };
}

