import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkResponseMeta {
  created: number;
  existing: number;
  failed: number;
}

export function CreateListingBulkResponseMetaFromJSON(json: any): CreateListingBulkResponseMeta {
  return CreateListingBulkResponseMetaFromJSONTyped(json, false);
}

export function CreateListingBulkResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkResponseMeta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'created': json['created'],
    'existing': json['existing'],
    'failed': json['failed'],
  };
}

export function CreateListingBulkResponseMetaToJSON(value?: CreateListingBulkResponseMeta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'created': value.created,
    'existing': value.existing,
    'failed': value.failed,
  };
}

