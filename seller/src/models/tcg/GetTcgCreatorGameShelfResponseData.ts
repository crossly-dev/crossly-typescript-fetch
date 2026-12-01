import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgCreatorGameShelfResponseDataCards,
  GetTcgCreatorGameShelfResponseDataCardsFromJSON,
  GetTcgCreatorGameShelfResponseDataCardsFromJSONTyped,
  GetTcgCreatorGameShelfResponseDataCardsToJSON,
} from './GetTcgCreatorGameShelfResponseDataCards.ts';
import {
  GetTcgCreatorGameShelfResponseDataPack,
  GetTcgCreatorGameShelfResponseDataPackFromJSON,
  GetTcgCreatorGameShelfResponseDataPackFromJSONTyped,
  GetTcgCreatorGameShelfResponseDataPackToJSON,
} from './GetTcgCreatorGameShelfResponseDataPack.ts';

export interface GetTcgCreatorGameShelfResponseData {
  pack?: GetTcgCreatorGameShelfResponseDataPack | null;
  cards: Array<GetTcgCreatorGameShelfResponseDataCards>;
}

export function GetTcgCreatorGameShelfResponseDataFromJSON(json: any): GetTcgCreatorGameShelfResponseData {
  return GetTcgCreatorGameShelfResponseDataFromJSONTyped(json, false);
}

export function GetTcgCreatorGameShelfResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameShelfResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pack': !exists(json, 'pack') ? undefined : GetTcgCreatorGameShelfResponseDataPackFromJSON(json['pack']),
    'cards': ((json['cards'] as Array<any>).map(GetTcgCreatorGameShelfResponseDataCardsFromJSON)),
  };
}

export function GetTcgCreatorGameShelfResponseDataToJSON(value?: GetTcgCreatorGameShelfResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pack': GetTcgCreatorGameShelfResponseDataPackToJSON(value.pack),
    'cards': ((value.cards as Array<any>).map(GetTcgCreatorGameShelfResponseDataCardsToJSON)),
  };
}

