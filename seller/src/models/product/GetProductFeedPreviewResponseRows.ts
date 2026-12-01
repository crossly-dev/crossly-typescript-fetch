import { exists, mapValues } from '../../runtime.ts';
export interface GetProductFeedPreviewResponseRows {
  listingId: string;
  included: boolean;
  values: { [key: string]: any; };
  issues: Array<{ [key: string]: any; }>;
  overridden: boolean;
}

export function GetProductFeedPreviewResponseRowsFromJSON(json: any): GetProductFeedPreviewResponseRows {
  return GetProductFeedPreviewResponseRowsFromJSONTyped(json, false);
}

export function GetProductFeedPreviewResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedPreviewResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'included': json['included'],
    'values': json['values'],
    'issues': json['issues'],
    'overridden': json['overridden'],
  };
}

export function GetProductFeedPreviewResponseRowsToJSON(value?: GetProductFeedPreviewResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'included': value.included,
    'values': value.values,
    'issues': value.issues,
    'overridden': value.overridden,
  };
}

