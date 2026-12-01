import { exists, mapValues } from '../../runtime.ts';
export interface GetMainStageResponseStreamLot {
  id: string;
  sessionId: string;
  lotNumber: number;
  title: string;
  imageUrl?: string | null;
  /**
   * Integer cents; 0 until somebody bids.
   */
  currentBidCents: number;
  /**
   * What the bid transaction will demand next -- the api's own figure.
   */
  minimumNextBidCents: number;
}

export function GetMainStageResponseStreamLotFromJSON(json: any): GetMainStageResponseStreamLot {
  return GetMainStageResponseStreamLotFromJSONTyped(json, false);
}

export function GetMainStageResponseStreamLotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseStreamLot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sessionId': json['sessionId'],
    'lotNumber': json['lotNumber'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'currentBidCents': json['currentBidCents'],
    'minimumNextBidCents': json['minimumNextBidCents'],
  };
}

export function GetMainStageResponseStreamLotToJSON(value?: GetMainStageResponseStreamLot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sessionId': value.sessionId,
    'lotNumber': value.lotNumber,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'currentBidCents': value.currentBidCents,
    'minimumNextBidCents': value.minimumNextBidCents,
  };
}

