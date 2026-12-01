import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockEvolutionClaimResponse {
  ownershipId: string;
  cosmeticId: string;
}

export function CreateTradeBlockEvolutionClaimResponseFromJSON(json: any): CreateTradeBlockEvolutionClaimResponse {
  return CreateTradeBlockEvolutionClaimResponseFromJSONTyped(json, false);
}

export function CreateTradeBlockEvolutionClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionClaimResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'cosmeticId': json['cosmeticId'],
  };
}

export function CreateTradeBlockEvolutionClaimResponseToJSON(value?: CreateTradeBlockEvolutionClaimResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownershipId': value.ownershipId,
    'cosmeticId': value.cosmeticId,
  };
}

