import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkResponseData,
  CreateListingBulkResponseDataFromJSON,
  CreateListingBulkResponseDataFromJSONTyped,
  CreateListingBulkResponseDataToJSON,
} from './CreateListingBulkResponseData.ts';
import {
  CreateListingBulkResponseMeta,
  CreateListingBulkResponseMetaFromJSON,
  CreateListingBulkResponseMetaFromJSONTyped,
  CreateListingBulkResponseMetaToJSON,
} from './CreateListingBulkResponseMeta.ts';

export interface CreateListingBulkResponse {
  data: Array<CreateListingBulkResponseData>;
  meta: CreateListingBulkResponseMeta;
}

export function CreateListingBulkResponseFromJSON(json: any): CreateListingBulkResponse {
  return CreateListingBulkResponseFromJSONTyped(json, false);
}

export function CreateListingBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateListingBulkResponseDataFromJSON)),
    'meta': CreateListingBulkResponseMetaFromJSON(json['meta']),
  };
}

export function CreateListingBulkResponseToJSON(value?: CreateListingBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateListingBulkResponseDataToJSON)),
    'meta': CreateListingBulkResponseMetaToJSON(value.meta),
  };
}

