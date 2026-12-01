import { exists, mapValues } from '../../runtime.ts';
/**
 * The store the feed is built for and its domain.
 */
export interface GetProductFeedReportResponseStore {
  id?: string | null;
  name?: string | null;
  domain?: string | null;
  url: string;
}

export function GetProductFeedReportResponseStoreFromJSON(json: any): GetProductFeedReportResponseStore {
  return GetProductFeedReportResponseStoreFromJSONTyped(json, false);
}

export function GetProductFeedReportResponseStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponseStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'domain': !exists(json, 'domain') ? undefined : json['domain'],
    'url': json['url'],
  };
}

export function GetProductFeedReportResponseStoreToJSON(value?: GetProductFeedReportResponseStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'domain': value.domain,
    'url': value.url,
  };
}

