import { exists, mapValues } from '../../runtime.ts';
import {
  CodeName,
  CodeNameFromJSON,
  CodeNameFromJSONTyped,
  CodeNameToJSON,
} from '../common/CodeName.ts';
import {
  CreatorCardSetResponseDataDraftCosm,
  CreatorCardSetResponseDataDraftCosmFromJSON,
  CreatorCardSetResponseDataDraftCosmFromJSONTyped,
  CreatorCardSetResponseDataDraftCosmToJSON,
} from '../common/CreatorCardSetResponseDataDraftCosm.ts';
import {
  GetTcgCreatorGameResponseDataCards,
  GetTcgCreatorGameResponseDataCardsFromJSON,
  GetTcgCreatorGameResponseDataCardsFromJSONTyped,
  GetTcgCreatorGameResponseDataCardsToJSON,
} from './GetTcgCreatorGameResponseDataCards.ts';
import {
  GetTcgCreatorGameResponseDataFrame,
  GetTcgCreatorGameResponseDataFrameFromJSON,
  GetTcgCreatorGameResponseDataFrameFromJSONTyped,
  GetTcgCreatorGameResponseDataFrameToJSON,
} from './GetTcgCreatorGameResponseDataFrame.ts';

export interface GetTcgCreatorGameResponseData {
  id: string;
  name: string;
  version: string;
  set: CodeName;
  description: string;
  minutes: number;
  rating: GetTcgCreatorGameResponseDataRatingEnum;
  frame?: GetTcgCreatorGameResponseDataFrame | null;
  cosm: CreatorCardSetResponseDataDraftCosm;
  thumbUrl?: string | null;
  cards: Array<GetTcgCreatorGameResponseDataCards>;
}

export enum GetTcgCreatorGameResponseDataRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}

export function GetTcgCreatorGameResponseDataFromJSON(json: any): GetTcgCreatorGameResponseData {
  return GetTcgCreatorGameResponseDataFromJSONTyped(json, false);
}

export function GetTcgCreatorGameResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'version': json['version'],
    'set': CodeNameFromJSON(json['set']),
    'description': json['description'],
    'minutes': json['minutes'],
    'rating': json['rating'],
    'frame': !exists(json, 'frame') ? undefined : GetTcgCreatorGameResponseDataFrameFromJSON(json['frame']),
    'cosm': CreatorCardSetResponseDataDraftCosmFromJSON(json['cosm']),
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'cards': ((json['cards'] as Array<any>).map(GetTcgCreatorGameResponseDataCardsFromJSON)),
  };
}

export function GetTcgCreatorGameResponseDataToJSON(value?: GetTcgCreatorGameResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'version': value.version,
    'set': CodeNameToJSON(value.set),
    'description': value.description,
    'minutes': value.minutes,
    'rating': value.rating,
    'frame': GetTcgCreatorGameResponseDataFrameToJSON(value.frame),
    'cosm': CreatorCardSetResponseDataDraftCosmToJSON(value.cosm),
    'thumbUrl': value.thumbUrl,
    'cards': ((value.cards as Array<any>).map(GetTcgCreatorGameResponseDataCardsToJSON)),
  };
}

