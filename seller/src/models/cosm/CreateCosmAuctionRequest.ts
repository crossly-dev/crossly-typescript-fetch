import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmAuctionRequest {
  subjectId: string;
  ownershipId: string;
  /**
   * Base units, as a string. See the module docblock.
   */
  askBaseUnits: string;
  expiresAt?: string;
}

export function CreateCosmAuctionRequestFromJSON(json: any): CreateCosmAuctionRequest {
  return CreateCosmAuctionRequestFromJSONTyped(json, false);
}

export function CreateCosmAuctionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAuctionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'ownershipId': json['ownershipId'],
    'askBaseUnits': json['askBaseUnits'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function CreateCosmAuctionRequestToJSON(value?: CreateCosmAuctionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'ownershipId': value.ownershipId,
    'askBaseUnits': value.askBaseUnits,
    'expiresAt': value.expiresAt,
  };
}

