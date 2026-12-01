import { exists, mapValues } from '../../runtime.ts';
/**
 * A trading_cards production candidate for this set, when one exists (the print run itself).
 */
export interface GetCreatorCardSetProgressResponseDataProduction {
  candidateId: string;
  status: string;
}

export function GetCreatorCardSetProgressResponseDataProductionFromJSON(json: any): GetCreatorCardSetProgressResponseDataProduction {
  return GetCreatorCardSetProgressResponseDataProductionFromJSONTyped(json, false);
}

export function GetCreatorCardSetProgressResponseDataProductionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponseDataProduction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'candidateId': json['candidateId'],
    'status': json['status'],
  };
}

export function GetCreatorCardSetProgressResponseDataProductionToJSON(value?: GetCreatorCardSetProgressResponseDataProduction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'candidateId': value.candidateId,
    'status': value.status,
  };
}

