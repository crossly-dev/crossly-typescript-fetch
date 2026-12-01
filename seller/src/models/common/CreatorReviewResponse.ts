import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorCreationReviewsItem,
  ListCreatorCreationReviewsItemFromJSON,
  ListCreatorCreationReviewsItemFromJSONTyped,
  ListCreatorCreationReviewsItemToJSON,
} from '../creator/ListCreatorCreationReviewsItem.ts';

export interface CreatorReviewResponse {
  data: ListCreatorCreationReviewsItem;
}

export function CreatorReviewResponseFromJSON(json: any): CreatorReviewResponse {
  return CreatorReviewResponseFromJSONTyped(json, false);
}

export function CreatorReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorReviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListCreatorCreationReviewsItemFromJSON(json['data']),
  };
}

export function CreatorReviewResponseToJSON(value?: CreatorReviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListCreatorCreationReviewsItemToJSON(value.data),
  };
}

