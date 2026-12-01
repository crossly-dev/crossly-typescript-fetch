import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewResponseRows {
  listingId: string;
  title?: string | null;
  before: { [key: string]: any; };
  after: { [key: string]: any; };
  rejects: Array<{ [key: string]: any; }>;
}

export function CreateListingBulkUpdatePreviewResponseRowsFromJSON(json: any): CreateListingBulkUpdatePreviewResponseRows {
  return CreateListingBulkUpdatePreviewResponseRowsFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'before': json['before'],
    'after': json['after'],
    'rejects': json['rejects'],
  };
}

export function CreateListingBulkUpdatePreviewResponseRowsToJSON(value?: CreateListingBulkUpdatePreviewResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'before': value.before,
    'after': value.after,
    'rejects': value.rejects,
  };
}

