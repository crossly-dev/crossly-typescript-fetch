import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLookbookResponseDataDesignBrand,
  CreateLookbookResponseDataDesignBrandFromJSON,
  CreateLookbookResponseDataDesignBrandFromJSONTyped,
  CreateLookbookResponseDataDesignBrandToJSON,
} from './CreateLookbookResponseDataDesignBrand.ts';
import {
  WH,
  WHFromJSON,
  WHFromJSONTyped,
  WHToJSON,
} from '../common/WH.ts';

export interface CreateLookbookResponseDataDesign {
  schema: number;
  size: WH;
  pages: Array<{ [key: string]: any; }>;
  brand?: CreateLookbookResponseDataDesignBrand | null;
}

export function CreateLookbookResponseDataDesignFromJSON(json: any): CreateLookbookResponseDataDesign {
  return CreateLookbookResponseDataDesignFromJSONTyped(json, false);
}

export function CreateLookbookResponseDataDesignFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponseDataDesign {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'schema': json['schema'],
    'size': WHFromJSON(json['size']),
    'pages': json['pages'],
    'brand': !exists(json, 'brand') ? undefined : CreateLookbookResponseDataDesignBrandFromJSON(json['brand']),
  };
}

export function CreateLookbookResponseDataDesignToJSON(value?: CreateLookbookResponseDataDesign | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'schema': value.schema,
    'size': WHToJSON(value.size),
    'pages': value.pages,
    'brand': CreateLookbookResponseDataDesignBrandToJSON(value.brand),
  };
}

