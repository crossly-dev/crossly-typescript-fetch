import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPackageToolboxResponseData {
  toolboxAssetId: string;
}

export function CreateWorldPackageToolboxResponseDataFromJSON(json: any): CreateWorldPackageToolboxResponseData {
  return CreateWorldPackageToolboxResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPackageToolboxResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageToolboxResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'toolboxAssetId': json['toolboxAssetId'],
  };
}

export function CreateWorldPackageToolboxResponseDataToJSON(value?: CreateWorldPackageToolboxResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'toolboxAssetId': value.toolboxAssetId,
  };
}

