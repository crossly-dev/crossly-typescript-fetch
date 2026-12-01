import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgCreatorGamePackOpenResponseDataCards {
  cardId: string;
  ownershipId: string;
  editionNumber?: number | null;
}

export function CreateTcgCreatorGamePackOpenResponseDataCardsFromJSON(json: any): CreateTcgCreatorGamePackOpenResponseDataCards {
  return CreateTcgCreatorGamePackOpenResponseDataCardsFromJSONTyped(json, false);
}

export function CreateTcgCreatorGamePackOpenResponseDataCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGamePackOpenResponseDataCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cardId': json['cardId'],
    'ownershipId': json['ownershipId'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
  };
}

export function CreateTcgCreatorGamePackOpenResponseDataCardsToJSON(value?: CreateTcgCreatorGamePackOpenResponseDataCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cardId': value.cardId,
    'ownershipId': value.ownershipId,
    'editionNumber': value.editionNumber,
  };
}

