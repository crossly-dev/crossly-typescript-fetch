import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerMaterialiseResponseData {
  mintRequestId: string;
  transactionBase64: string;
  assetAddress: string;
  assetSignerSecretBase64: string;
  metadataUri: string;
  metadataSha256: string;
  recentBlockhash: string;
  lastValidBlockHeight: number;
  expiresAt: string;
}

export function CreateCosmDesignerMaterialiseResponseDataFromJSON(json: any): CreateCosmDesignerMaterialiseResponseData {
  return CreateCosmDesignerMaterialiseResponseDataFromJSONTyped(json, false);
}

export function CreateCosmDesignerMaterialiseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mintRequestId': json['mintRequestId'],
    'transactionBase64': json['transactionBase64'],
    'assetAddress': json['assetAddress'],
    'assetSignerSecretBase64': json['assetSignerSecretBase64'],
    'metadataUri': json['metadataUri'],
    'metadataSha256': json['metadataSha256'],
    'recentBlockhash': json['recentBlockhash'],
    'lastValidBlockHeight': json['lastValidBlockHeight'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateCosmDesignerMaterialiseResponseDataToJSON(value?: CreateCosmDesignerMaterialiseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mintRequestId': value.mintRequestId,
    'transactionBase64': value.transactionBase64,
    'assetAddress': value.assetAddress,
    'assetSignerSecretBase64': value.assetSignerSecretBase64,
    'metadataUri': value.metadataUri,
    'metadataSha256': value.metadataSha256,
    'recentBlockhash': value.recentBlockhash,
    'lastValidBlockHeight': value.lastValidBlockHeight,
    'expiresAt': value.expiresAt,
  };
}

