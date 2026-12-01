import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerPackOpeningsItemProofTierWeights {
  id: string;
  weight: number;
}

export function ListBuyerPackOpeningsItemProofTierWeightsFromJSON(json: any): ListBuyerPackOpeningsItemProofTierWeights {
  return ListBuyerPackOpeningsItemProofTierWeightsFromJSONTyped(json, false);
}

export function ListBuyerPackOpeningsItemProofTierWeightsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsItemProofTierWeights {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'weight': json['weight'],
  };
}

export function ListBuyerPackOpeningsItemProofTierWeightsToJSON(value?: ListBuyerPackOpeningsItemProofTierWeights | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'weight': value.weight,
  };
}

