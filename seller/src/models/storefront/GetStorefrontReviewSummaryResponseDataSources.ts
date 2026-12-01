import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontReviewSummaryResponseDataSources {
  platform: GetStorefrontReviewSummaryResponseDataSourcesPlatformEnum;
  /**
   * The store can use a live connection on this marketplace.
   */
  connected: boolean;
  /**
   * Reviews copied so far.
   */
  imported: number;
  lastImportedAt?: string | null;
}

export enum GetStorefrontReviewSummaryResponseDataSourcesPlatformEnum {
  Ebay = 'ebay',
  Etsy = 'etsy'
}

export function GetStorefrontReviewSummaryResponseDataSourcesFromJSON(json: any): GetStorefrontReviewSummaryResponseDataSources {
  return GetStorefrontReviewSummaryResponseDataSourcesFromJSONTyped(json, false);
}

export function GetStorefrontReviewSummaryResponseDataSourcesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponseDataSources {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'connected': json['connected'],
    'imported': json['imported'],
    'lastImportedAt': !exists(json, 'lastImportedAt') ? undefined : json['lastImportedAt'],
  };
}

export function GetStorefrontReviewSummaryResponseDataSourcesToJSON(value?: GetStorefrontReviewSummaryResponseDataSources | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'connected': value.connected,
    'imported': value.imported,
    'lastImportedAt': value.lastImportedAt,
  };
}

