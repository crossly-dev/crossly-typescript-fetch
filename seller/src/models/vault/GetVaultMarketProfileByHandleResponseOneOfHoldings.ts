import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProfileByHandleResponseOneOfHoldings {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  weightBps?: number | null;
  quality: GetVaultMarketProfileByHandleResponseOneOfHoldingsQualityEnum;
}

export enum GetVaultMarketProfileByHandleResponseOneOfHoldingsQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSON(json: any): GetVaultMarketProfileByHandleResponseOneOfHoldings {
  return GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSONTyped(json, false);
}

export function GetVaultMarketProfileByHandleResponseOneOfHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProfileByHandleResponseOneOfHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'weightBps': !exists(json, 'weightBps') ? undefined : json['weightBps'],
    'quality': json['quality'],
  };
}

export function GetVaultMarketProfileByHandleResponseOneOfHoldingsToJSON(value?: GetVaultMarketProfileByHandleResponseOneOfHoldings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'weightBps': value.weightBps,
    'quality': value.quality,
  };
}

