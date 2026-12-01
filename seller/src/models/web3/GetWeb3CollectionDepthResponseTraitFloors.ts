import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionDepthResponseTraitFloors {
  traitType: string;
  value: string;
  floorWei: string;
  listed: number;
}

export function GetWeb3CollectionDepthResponseTraitFloorsFromJSON(json: any): GetWeb3CollectionDepthResponseTraitFloors {
  return GetWeb3CollectionDepthResponseTraitFloorsFromJSONTyped(json, false);
}

export function GetWeb3CollectionDepthResponseTraitFloorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionDepthResponseTraitFloors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traitType': json['traitType'],
    'value': json['value'],
    'floorWei': json['floorWei'],
    'listed': json['listed'],
  };
}

export function GetWeb3CollectionDepthResponseTraitFloorsToJSON(value?: GetWeb3CollectionDepthResponseTraitFloors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'traitType': value.traitType,
    'value': value.value,
    'floorWei': value.floorWei,
    'listed': value.listed,
  };
}

