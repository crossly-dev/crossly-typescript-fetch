import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingLinkBulkResponseMeta {
  linked: number;
  alreadyLinked: number;
  failed: number;
}

export function CreateListingLinkBulkResponseMetaFromJSON(json: any): CreateListingLinkBulkResponseMeta {
  return CreateListingLinkBulkResponseMetaFromJSONTyped(json, false);
}

export function CreateListingLinkBulkResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkBulkResponseMeta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'linked': json['linked'],
    'alreadyLinked': json['alreadyLinked'],
    'failed': json['failed'],
  };
}

export function CreateListingLinkBulkResponseMetaToJSON(value?: CreateListingLinkBulkResponseMeta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'linked': value.linked,
    'alreadyLinked': value.alreadyLinked,
    'failed': value.failed,
  };
}

