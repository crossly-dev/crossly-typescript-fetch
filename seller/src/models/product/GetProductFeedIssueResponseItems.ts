import { exists, mapValues } from '../../runtime.ts';
export interface GetProductFeedIssueResponseItems {
  listingId: string;
  itemId: string;
  title: string;
  link: string;
  included: boolean;
  issues: Array<{ [key: string]: any; }>;
  /**
   * True when the seller set an override for this listing in this feed.
   */
  overridden: boolean;
}

export function GetProductFeedIssueResponseItemsFromJSON(json: any): GetProductFeedIssueResponseItems {
  return GetProductFeedIssueResponseItemsFromJSONTyped(json, false);
}

export function GetProductFeedIssueResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedIssueResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'itemId': json['itemId'],
    'title': json['title'],
    'link': json['link'],
    'included': json['included'],
    'issues': json['issues'],
    'overridden': json['overridden'],
  };
}

export function GetProductFeedIssueResponseItemsToJSON(value?: GetProductFeedIssueResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'itemId': value.itemId,
    'title': value.title,
    'link': value.link,
    'included': value.included,
    'issues': value.issues,
    'overridden': value.overridden,
  };
}

