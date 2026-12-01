import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerMaterialiseConfirmResponseData {
  mintAddress: string;
  ownershipVoided: boolean;
}

export function CreateCosmDesignerMaterialiseConfirmResponseDataFromJSON(json: any): CreateCosmDesignerMaterialiseConfirmResponseData {
  return CreateCosmDesignerMaterialiseConfirmResponseDataFromJSONTyped(json, false);
}

export function CreateCosmDesignerMaterialiseConfirmResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseConfirmResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mintAddress': json['mintAddress'],
    'ownershipVoided': json['ownershipVoided'],
  };
}

export function CreateCosmDesignerMaterialiseConfirmResponseDataToJSON(value?: CreateCosmDesignerMaterialiseConfirmResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mintAddress': value.mintAddress,
    'ownershipVoided': value.ownershipVoided,
  };
}

