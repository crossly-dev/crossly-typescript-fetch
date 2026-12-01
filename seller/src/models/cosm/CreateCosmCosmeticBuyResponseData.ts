import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmCosmeticBuyResponseData {
  ownershipId: string;
  cosmeticId: string;
  editionNumber?: number | null;
  bound: boolean;
  burnedBaseUnits: string;
}

export function CreateCosmCosmeticBuyResponseDataFromJSON(json: any): CreateCosmCosmeticBuyResponseData {
  return CreateCosmCosmeticBuyResponseDataFromJSONTyped(json, false);
}

export function CreateCosmCosmeticBuyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'cosmeticId': json['cosmeticId'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'bound': json['bound'],
    'burnedBaseUnits': json['burnedBaseUnits'],
  };
}

export function CreateCosmCosmeticBuyResponseDataToJSON(value?: CreateCosmCosmeticBuyResponseData | null): any {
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
    'bound': value.bound,
    'burnedBaseUnits': value.burnedBaseUnits,
  };
}

