import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontReviewsItem,
  ListStorefrontReviewsItemFromJSON,
  ListStorefrontReviewsItemFromJSONTyped,
  ListStorefrontReviewsItemToJSON,
} from './ListStorefrontReviewsItem.ts';

export interface UpdateStorefrontReviewResponse {
  data: ListStorefrontReviewsItem;
}

export function UpdateStorefrontReviewResponseFromJSON(json: any): UpdateStorefrontReviewResponse {
  return UpdateStorefrontReviewResponseFromJSONTyped(json, false);
}

export function UpdateStorefrontReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontReviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListStorefrontReviewsItemFromJSON(json['data']),
  };
}

export function UpdateStorefrontReviewResponseToJSON(value?: UpdateStorefrontReviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListStorefrontReviewsItemToJSON(value.data),
  };
}

