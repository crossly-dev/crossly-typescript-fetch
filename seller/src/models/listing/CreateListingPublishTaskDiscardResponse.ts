import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingPublishTasksItem,
  ListListingPublishTasksItemFromJSON,
  ListListingPublishTasksItemFromJSONTyped,
  ListListingPublishTasksItemToJSON,
} from './ListListingPublishTasksItem.ts';

export interface CreateListingPublishTaskDiscardResponse {
  data: ListListingPublishTasksItem;
}

export function CreateListingPublishTaskDiscardResponseFromJSON(json: any): CreateListingPublishTaskDiscardResponse {
  return CreateListingPublishTaskDiscardResponseFromJSONTyped(json, false);
}

export function CreateListingPublishTaskDiscardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskDiscardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListListingPublishTasksItemFromJSON(json['data']),
  };
}

export function CreateListingPublishTaskDiscardResponseToJSON(value?: CreateListingPublishTaskDiscardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListListingPublishTasksItemToJSON(value.data),
  };
}

