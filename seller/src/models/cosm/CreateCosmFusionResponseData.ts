import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmFusionResponseData {
  ownershipId: string;
  cosmeticId: string;
  editionNumber?: number | null;
  burnedBaseUnits: string;
}

export function CreateCosmFusionResponseDataFromJSON(json: any): CreateCosmFusionResponseData {
  return CreateCosmFusionResponseDataFromJSONTyped(json, false);
}

export function CreateCosmFusionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmFusionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'cosmeticId': json['cosmeticId'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'burnedBaseUnits': json['burnedBaseUnits'],
  };
}

export function CreateCosmFusionResponseDataToJSON(value?: CreateCosmFusionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownershipId': value.ownershipId,
    'cosmeticId': value.cosmeticId,
    'editionNumber': value.editionNumber,
    'burnedBaseUnits': value.burnedBaseUnits,
  };
}

