import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontSectionsItem,
  ListStorefrontSectionsItemFromJSON,
  ListStorefrontSectionsItemFromJSONTyped,
  ListStorefrontSectionsItemToJSON,
} from '../storefront/ListStorefrontSectionsItem.ts';

export interface StorefrontSectionResponse {
  data: ListStorefrontSectionsItem;
}

export function StorefrontSectionResponseFromJSON(json: any): StorefrontSectionResponse {
  return StorefrontSectionResponseFromJSONTyped(json, false);
}

export function StorefrontSectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStorefrontSectionsItemFromJSON(json['data']),
  };
}

export function StorefrontSectionResponseToJSON(value?: StorefrontSectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStorefrontSectionsItemToJSON(value.data),
  };
}

