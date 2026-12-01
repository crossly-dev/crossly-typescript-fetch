import { exists, mapValues } from '../../runtime.ts';
import {
  CreatorCardSetResponseDataDraftCards,
  CreatorCardSetResponseDataDraftCardsFromJSON,
  CreatorCardSetResponseDataDraftCardsFromJSONTyped,
  CreatorCardSetResponseDataDraftCardsToJSON,
} from './CreatorCardSetResponseDataDraftCards.ts';
import {
  CreatorCardSetResponseDataDraftCosm,
  CreatorCardSetResponseDataDraftCosmFromJSON,
  CreatorCardSetResponseDataDraftCosmFromJSONTyped,
  CreatorCardSetResponseDataDraftCosmToJSON,
} from './CreatorCardSetResponseDataDraftCosm.ts';
import {
  CreatorCardSetResponseDataDraftFrame,
  CreatorCardSetResponseDataDraftFrameFromJSON,
  CreatorCardSetResponseDataDraftFrameFromJSONTyped,
  CreatorCardSetResponseDataDraftFrameToJSON,
} from './CreatorCardSetResponseDataDraftFrame.ts';
import {
  CreatorCardSetResponseDataDraftPrint,
  CreatorCardSetResponseDataDraftPrintFromJSON,
  CreatorCardSetResponseDataDraftPrintFromJSONTyped,
  CreatorCardSetResponseDataDraftPrintToJSON,
} from './CreatorCardSetResponseDataDraftPrint.ts';

export interface CreatorCardSetResponseDataDraft {
  name: string;
  description: string;
  rating: CreatorCardSetResponseDataDraftRatingEnum;
  cosm: CreatorCardSetResponseDataDraftCosm;
  print: CreatorCardSetResponseDataDraftPrint;
  cards: Array<CreatorCardSetResponseDataDraftCards>;
  gameId: string;
  chainAutoUnlock: boolean;
  minutes: number;
  setCode: string;
  frame: CreatorCardSetResponseDataDraftFrame;
  setTitle: string;
}

export enum CreatorCardSetResponseDataDraftRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}

export function CreatorCardSetResponseDataDraftFromJSON(json: any): CreatorCardSetResponseDataDraft {
  return CreatorCardSetResponseDataDraftFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'description': json['description'],
    'rating': json['rating'],
    'cosm': CreatorCardSetResponseDataDraftCosmFromJSON(json['cosm']),
    'print': CreatorCardSetResponseDataDraftPrintFromJSON(json['print']),
    'cards': ((json['cards'] as Array<any>).map(CreatorCardSetResponseDataDraftCardsFromJSON)),
    'gameId': json['gameId'],
    'chainAutoUnlock': json['chainAutoUnlock'],
    'minutes': json['minutes'],
    'setCode': json['setCode'],
    'frame': CreatorCardSetResponseDataDraftFrameFromJSON(json['frame']),
    'setTitle': json['setTitle'],
  };
}

export function CreatorCardSetResponseDataDraftToJSON(value?: CreatorCardSetResponseDataDraft | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'rating': value.rating,
    'cosm': CreatorCardSetResponseDataDraftCosmToJSON(value.cosm),
    'print': CreatorCardSetResponseDataDraftPrintToJSON(value.print),
    'cards': ((value.cards as Array<any>).map(CreatorCardSetResponseDataDraftCardsToJSON)),
    'gameId': value.gameId,
    'chainAutoUnlock': value.chainAutoUnlock,
    'minutes': value.minutes,
    'setCode': value.setCode,
    'frame': CreatorCardSetResponseDataDraftFrameToJSON(value.frame),
    'setTitle': value.setTitle,
  };
}

