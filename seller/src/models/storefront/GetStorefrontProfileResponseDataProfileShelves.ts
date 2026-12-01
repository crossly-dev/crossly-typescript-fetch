import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontProfileResponseDataProfileShelves {
  id: string;
  title: string;
  source: { [key: string]: any; };
  layout: GetStorefrontProfileResponseDataProfileShelvesLayoutEnum;
}

export enum GetStorefrontProfileResponseDataProfileShelvesLayoutEnum {
  Rail = 'rail',
  Grid = 'grid'
}

export function GetStorefrontProfileResponseDataProfileShelvesFromJSON(json: any): GetStorefrontProfileResponseDataProfileShelves {
  return GetStorefrontProfileResponseDataProfileShelvesFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataProfileShelvesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfileShelves {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'source': json['source'],
    'layout': json['layout'],
  };
}

export function GetStorefrontProfileResponseDataProfileShelvesToJSON(value?: GetStorefrontProfileResponseDataProfileShelves | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'source': value.source,
    'layout': value.layout,
  };
}

