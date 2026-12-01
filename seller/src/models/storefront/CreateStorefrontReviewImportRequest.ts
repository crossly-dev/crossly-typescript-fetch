import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontReviewImportRequest {
  platform?: CreateStorefrontReviewImportRequestPlatformEnum;
}

export enum CreateStorefrontReviewImportRequestPlatformEnum {
  Ebay = 'ebay',
  Etsy = 'etsy'
}

export function CreateStorefrontReviewImportRequestFromJSON(json: any): CreateStorefrontReviewImportRequest {
  return CreateStorefrontReviewImportRequestFromJSONTyped(json, false);
}

export function CreateStorefrontReviewImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontReviewImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
  };
}

export function CreateStorefrontReviewImportRequestToJSON(value?: CreateStorefrontReviewImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
  };
}

