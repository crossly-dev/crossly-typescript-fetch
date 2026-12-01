import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerMaterialiseRequest {
  subjectId: string;
  ownershipId: string;
  /**
   * The holder's OWN wallet. The platform never holds the NFT.
   */
  destinationOwner: string;
}

export function CreateCosmDesignerMaterialiseRequestFromJSON(json: any): CreateCosmDesignerMaterialiseRequest {
  return CreateCosmDesignerMaterialiseRequestFromJSONTyped(json, false);
}

export function CreateCosmDesignerMaterialiseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'ownershipId': json['ownershipId'],
    'destinationOwner': json['destinationOwner'],
  };
}

export function CreateCosmDesignerMaterialiseRequestToJSON(value?: CreateCosmDesignerMaterialiseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'ownershipId': value.ownershipId,
    'destinationOwner': value.destinationOwner,
  };
}

