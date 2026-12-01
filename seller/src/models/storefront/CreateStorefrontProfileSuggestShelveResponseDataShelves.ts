import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontProfileSuggestShelveResponseDataShelvesSource,
  CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceFromJSON,
  CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceFromJSONTyped,
  CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceToJSON,
} from './CreateStorefrontProfileSuggestShelveResponseDataShelvesSource.ts';

export interface CreateStorefrontProfileSuggestShelveResponseDataShelves {
  id: string;
  title: string;
  source: CreateStorefrontProfileSuggestShelveResponseDataShelvesSource;
  layout: CreateStorefrontProfileSuggestShelveResponseDataShelvesLayoutEnum;
}

export enum CreateStorefrontProfileSuggestShelveResponseDataShelvesLayoutEnum {
  Rail = 'rail',
  Grid = 'grid'
}

export function CreateStorefrontProfileSuggestShelveResponseDataShelvesFromJSON(json: any): CreateStorefrontProfileSuggestShelveResponseDataShelves {
  return CreateStorefrontProfileSuggestShelveResponseDataShelvesFromJSONTyped(json, false);
}

export function CreateStorefrontProfileSuggestShelveResponseDataShelvesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontProfileSuggestShelveResponseDataShelves {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'source': CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceFromJSON(json['source']),
    'layout': json['layout'],
  };
}

export function CreateStorefrontProfileSuggestShelveResponseDataShelvesToJSON(value?: CreateStorefrontProfileSuggestShelveResponseDataShelves | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'source': CreateStorefrontProfileSuggestShelveResponseDataShelvesSourceToJSON(value.source),
    'layout': value.layout,
  };
}

