import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingLinkBulkResponseMeta,
  CreateListingLinkBulkResponseMetaFromJSON,
  CreateListingLinkBulkResponseMetaFromJSONTyped,
  CreateListingLinkBulkResponseMetaToJSON,
} from './CreateListingLinkBulkResponseMeta.ts';

export interface CreateListingLinkBulkResponse {
  data: Array<any>;
  meta: CreateListingLinkBulkResponseMeta;
}

export function CreateListingLinkBulkResponseFromJSON(json: any): CreateListingLinkBulkResponse {
  return CreateListingLinkBulkResponseFromJSONTyped(json, false);
}

export function CreateListingLinkBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': json['data'],
    'meta': CreateListingLinkBulkResponseMetaFromJSON(json['meta']),
  };
}

export function CreateListingLinkBulkResponseToJSON(value?: CreateListingLinkBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': value.data,
    'meta': CreateListingLinkBulkResponseMetaToJSON(value.meta),
  };
}

