import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3RaribleDraftResponseTypedDataTypes {
  assetType: Array<{ [key: string]: any; }>;
  asset: Array<{ [key: string]: any; }>;
  order: Array<{ [key: string]: any; }>;
}

export function CreateWeb3RaribleDraftResponseTypedDataTypesFromJSON(json: any): CreateWeb3RaribleDraftResponseTypedDataTypes {
  return CreateWeb3RaribleDraftResponseTypedDataTypesFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftResponseTypedDataTypesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseTypedDataTypes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assetType': json['AssetType'],
    'asset': json['Asset'],
    'order': json['Order'],
  };
}

export function CreateWeb3RaribleDraftResponseTypedDataTypesToJSON(value?: CreateWeb3RaribleDraftResponseTypedDataTypes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'AssetType': value.assetType,
    'Asset': value.asset,
    'Order': value.order,
  };
}

