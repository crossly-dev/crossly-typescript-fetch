import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkDelistPreviewResponseMarketplaces {
  platform: string;
  activeCount: number;
  accountStatus: CreateListingBulkDelistPreviewResponseMarketplacesAccountStatusEnum;
}

export enum CreateListingBulkDelistPreviewResponseMarketplacesAccountStatusEnum {
  Active = 'active',
  Unknown = 'unknown',
  NeedsReauth = 'needs_reauth'
}

export function CreateListingBulkDelistPreviewResponseMarketplacesFromJSON(json: any): CreateListingBulkDelistPreviewResponseMarketplaces {
  return CreateListingBulkDelistPreviewResponseMarketplacesFromJSONTyped(json, false);
}

export function CreateListingBulkDelistPreviewResponseMarketplacesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDelistPreviewResponseMarketplaces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'activeCount': json['activeCount'],
    'accountStatus': json['accountStatus'],
  };
}

export function CreateListingBulkDelistPreviewResponseMarketplacesToJSON(value?: CreateListingBulkDelistPreviewResponseMarketplaces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'activeCount': value.activeCount,
    'accountStatus': value.accountStatus,
  };
}

