import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgLadderMeResponseDataQueued {
  since: string;
  deckId: string;
}

export function GetTcgLadderMeResponseDataQueuedFromJSON(json: any): GetTcgLadderMeResponseDataQueued {
  return GetTcgLadderMeResponseDataQueuedFromJSONTyped(json, false);
}

export function GetTcgLadderMeResponseDataQueuedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderMeResponseDataQueued {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
    'deckId': json['deckId'],
  };
}

export function GetTcgLadderMeResponseDataQueuedToJSON(value?: GetTcgLadderMeResponseDataQueued | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
    'deckId': value.deckId,
  };
}

