import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkAttachShowResponseData,
  CreateListingBulkAttachShowResponseDataFromJSON,
  CreateListingBulkAttachShowResponseDataFromJSONTyped,
  CreateListingBulkAttachShowResponseDataToJSON,
} from './CreateListingBulkAttachShowResponseData.ts';

export interface CreateListingBulkAttachShowResponse {
  data: CreateListingBulkAttachShowResponseData;
}

export function CreateListingBulkAttachShowResponseFromJSON(json: any): CreateListingBulkAttachShowResponse {
  return CreateListingBulkAttachShowResponseFromJSONTyped(json, false);
}

export function CreateListingBulkAttachShowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAttachShowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingBulkAttachShowResponseDataFromJSON(json['data']),
  };
}

export function CreateListingBulkAttachShowResponseToJSON(value?: CreateListingBulkAttachShowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingBulkAttachShowResponseDataToJSON(value.data),
  };
}

