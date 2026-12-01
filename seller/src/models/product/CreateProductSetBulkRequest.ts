import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductSetBulkRequest {
  action: CreateProductSetBulkRequestActionEnum;
  /**
   * Limit delist / relist to these platforms. Omit for every platform.
   */
  platforms?: Array<string>;
  /**
   * Relist only: proceed past the eBay free-listing quota (eBay charges per listing over).
   */
  confirmOverFreeQuota?: boolean;
}

export enum CreateProductSetBulkRequestActionEnum {
  Relist = 'relist',
  Delist = 'delist',
  CheckStatus = 'check-status'
}

export function CreateProductSetBulkRequestFromJSON(json: any): CreateProductSetBulkRequest {
  return CreateProductSetBulkRequestFromJSONTyped(json, false);
}

export function CreateProductSetBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'confirmOverFreeQuota': !exists(json, 'confirmOverFreeQuota') ? undefined : json['confirmOverFreeQuota'],
  };
}

export function CreateProductSetBulkRequestToJSON(value?: CreateProductSetBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'platforms': value.platforms,
    'confirmOverFreeQuota': value.confirmOverFreeQuota,
  };
}

