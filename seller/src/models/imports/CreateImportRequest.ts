import { exists, mapValues } from '../../runtime.ts';
export interface CreateImportRequest {
  platform: string;
  /**
   * eBay sites to import (EBAY_GB, …). Omit for every site. See GET /api/v1/imports/sites.
   */
  marketplaces?: Array<string>;
  /**
   * Also list what the import brings in on Crossly, once its details are filled in.
   */
  listOnCrossly?: boolean;
}

export function CreateImportRequestFromJSON(json: any): CreateImportRequest {
  return CreateImportRequestFromJSONTyped(json, false);
}

export function CreateImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'marketplaces': !exists(json, 'marketplaces') ? undefined : json['marketplaces'],
    'listOnCrossly': !exists(json, 'listOnCrossly') ? undefined : json['listOnCrossly'],
  };
}

export function CreateImportRequestToJSON(value?: CreateImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'marketplaces': value.marketplaces,
    'listOnCrossly': value.listOnCrossly,
  };
}

