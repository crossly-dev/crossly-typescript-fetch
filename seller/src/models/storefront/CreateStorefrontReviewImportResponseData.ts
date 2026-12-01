import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontReviewImportResponseData {
  platform: CreateStorefrontReviewImportResponseDataPlatformEnum;
  ok: boolean;
  /**
   * New reviews copied this run.
   */
  added: number;
  /**
   * Reviews already copied, refreshed.
   */
  updated: number;
  /**
   * Why it did not run or stopped (a sanitized sentence), when ok is false.
   */
  error?: string | null;
}

export enum CreateStorefrontReviewImportResponseDataPlatformEnum {
  Ebay = 'ebay',
  Etsy = 'etsy'
}

export function CreateStorefrontReviewImportResponseDataFromJSON(json: any): CreateStorefrontReviewImportResponseData {
  return CreateStorefrontReviewImportResponseDataFromJSONTyped(json, false);
}

export function CreateStorefrontReviewImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewImportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'ok': json['ok'],
    'added': json['added'],
    'updated': json['updated'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateStorefrontReviewImportResponseDataToJSON(value?: CreateStorefrontReviewImportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'ok': value.ok,
    'added': value.added,
    'updated': value.updated,
    'error': value.error,
  };
}

