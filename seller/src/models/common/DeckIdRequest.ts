import { exists, mapValues } from '../../runtime.ts';
export interface DeckIdRequest {
  deckId: string;
}

export function DeckIdRequestFromJSON(json: any): DeckIdRequest {
  return DeckIdRequestFromJSONTyped(json, false);
}

export function DeckIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeckIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deckId': json['deckId'],
  };
}

export function DeckIdRequestToJSON(value?: DeckIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deckId': value.deckId,
  };
}

