import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldInteractiveAssetResponseData {
  sha256: string;
  kind: CreateWorldInteractiveAssetResponseDataKindEnum;
  bytes: number;
  path: string;
}

export enum CreateWorldInteractiveAssetResponseDataKindEnum {
  Glb = 'glb',
  Png = 'png',
  Wav = 'wav'
}

export function CreateWorldInteractiveAssetResponseDataFromJSON(json: any): CreateWorldInteractiveAssetResponseData {
  return CreateWorldInteractiveAssetResponseDataFromJSONTyped(json, false);
}

export function CreateWorldInteractiveAssetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveAssetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sha256': json['sha256'],
    'kind': json['kind'],
    'bytes': json['bytes'],
    'path': json['path'],
  };
}

export function CreateWorldInteractiveAssetResponseDataToJSON(value?: CreateWorldInteractiveAssetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sha256': value.sha256,
    'kind': value.kind,
    'bytes': value.bytes,
    'path': value.path,
  };
}

