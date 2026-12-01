import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgCreatorGamePackOpenResponseDataCards,
  CreateTcgCreatorGamePackOpenResponseDataCardsFromJSON,
  CreateTcgCreatorGamePackOpenResponseDataCardsFromJSONTyped,
  CreateTcgCreatorGamePackOpenResponseDataCardsToJSON,
} from './CreateTcgCreatorGamePackOpenResponseDataCards.ts';

export interface CreateTcgCreatorGamePackOpenResponseData {
  cards: Array<CreateTcgCreatorGamePackOpenResponseDataCards>;
}

export function CreateTcgCreatorGamePackOpenResponseDataFromJSON(json: any): CreateTcgCreatorGamePackOpenResponseData {
  return CreateTcgCreatorGamePackOpenResponseDataFromJSONTyped(json, false);
}

export function CreateTcgCreatorGamePackOpenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGamePackOpenResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cards': ((json['cards'] as Array<any>).map(CreateTcgCreatorGamePackOpenResponseDataCardsFromJSON)),
  };
}

export function CreateTcgCreatorGamePackOpenResponseDataToJSON(value?: CreateTcgCreatorGamePackOpenResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cards': ((value.cards as Array<any>).map(CreateTcgCreatorGamePackOpenResponseDataCardsToJSON)),
  };
}

