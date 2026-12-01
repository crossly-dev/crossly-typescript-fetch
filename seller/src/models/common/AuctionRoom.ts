import { exists, mapValues } from '../../runtime.ts';
export interface AuctionRoom {
  auction: string;
  room?: string | null;
}

export function AuctionRoomFromJSON(json: any): AuctionRoom {
  return AuctionRoomFromJSONTyped(json, false);
}

export function AuctionRoomFromJSONTyped(json: any, ignoreDiscriminator: boolean): AuctionRoom {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'auction': json['auction'],
    'room': !exists(json, 'room') ? undefined : json['room'],
  };
}

export function AuctionRoomToJSON(value?: AuctionRoom | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'auction': value.auction,
    'room': value.room,
  };
}

