import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingImportByUrlRequest {
  platform: string;
  url: string;
  accountSlot?: number;
}

export function CreateListingImportByUrlRequestFromJSON(json: any): CreateListingImportByUrlRequest {
  return CreateListingImportByUrlRequestFromJSONTyped(json, false);
}

export function CreateListingImportByUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingImportByUrlRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'url': json['url'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
  };
}

export function CreateListingImportByUrlRequestToJSON(value?: CreateListingImportByUrlRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'url': value.url,
    'accountSlot': value.accountSlot,
  };
}

