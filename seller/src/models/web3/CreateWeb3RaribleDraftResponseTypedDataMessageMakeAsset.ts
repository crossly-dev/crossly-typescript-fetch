import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset {
  assetType: { [key: string]: any; };
  value: string;
}

export function CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSON(json: any): CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset {
  return CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assetType': json['assetType'],
    'value': json['value'],
  };
}

export function CreateWeb3RaribleDraftResponseTypedDataMessageMakeAssetToJSON(value?: CreateWeb3RaribleDraftResponseTypedDataMessageMakeAsset | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assetType': value.assetType,
    'value': value.value,
  };
}

