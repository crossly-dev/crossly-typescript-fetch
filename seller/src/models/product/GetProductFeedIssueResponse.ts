import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductFeedIssueResponseItems,
  GetProductFeedIssueResponseItemsFromJSON,
  GetProductFeedIssueResponseItemsFromJSONTyped,
  GetProductFeedIssueResponseItemsToJSON,
} from './GetProductFeedIssueResponseItems.ts';

export interface GetProductFeedIssueResponse {
  items: Array<GetProductFeedIssueResponseItems>;
  /**
   * Pass back as `after` for the next page; null = the end of the catalogue.
   */
  nextCursor?: string | null;
  scanned: number;
}

export function GetProductFeedIssueResponseFromJSON(json: any): GetProductFeedIssueResponse {
  return GetProductFeedIssueResponseFromJSONTyped(json, false);
}

export function GetProductFeedIssueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedIssueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetProductFeedIssueResponseItemsFromJSON)),
    'nextCursor': !exists(json, 'nextCursor') ? undefined : json['nextCursor'],
    'scanned': json['scanned'],
  };
}

export function GetProductFeedIssueResponseToJSON(value?: GetProductFeedIssueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetProductFeedIssueResponseItemsToJSON)),
    'nextCursor': value.nextCursor,
    'scanned': value.scanned,
  };
}

