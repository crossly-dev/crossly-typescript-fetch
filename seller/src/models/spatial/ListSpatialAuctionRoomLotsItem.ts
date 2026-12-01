import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialAuctionRoomLotsItem {
  id: string;
  lotNumber: number;
  title?: string | null;
  startingCents: number;
  currentBidCents: number;
  bidIncrementCents: number;
  /**
   * What the bid transaction will actually demand. Not recomputed on the
   * client — see the docblock on why one copy of this rule exists.
   */
  minimumNextBidCents: number;
  reserveMet: boolean;
  hammerAt?: Date | null;
  skipped: boolean;
  /**
   * The discriminator the whole boundary is written in terms of.
   */
  isDigital: boolean;
}

export function ListSpatialAuctionRoomLotsItemFromJSON(json: any): ListSpatialAuctionRoomLotsItem {
  return ListSpatialAuctionRoomLotsItemFromJSONTyped(json, false);
}

export function ListSpatialAuctionRoomLotsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialAuctionRoomLotsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'lotNumber': json['lotNumber'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'startingCents': json['startingCents'],
    'currentBidCents': json['currentBidCents'],
    'bidIncrementCents': json['bidIncrementCents'],
    'minimumNextBidCents': json['minimumNextBidCents'],
    'reserveMet': json['reserveMet'],
    'hammerAt': !exists(json, 'hammerAt') ? undefined : (json['hammerAt'] === null ? null : new Date(json['hammerAt'])),
    'skipped': json['skipped'],
    'isDigital': json['isDigital'],
  };
}

export function ListSpatialAuctionRoomLotsItemToJSON(value?: ListSpatialAuctionRoomLotsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'lotNumber': value.lotNumber,
    'title': value.title,
    'startingCents': value.startingCents,
    'currentBidCents': value.currentBidCents,
    'bidIncrementCents': value.bidIncrementCents,
    'minimumNextBidCents': value.minimumNextBidCents,
    'reserveMet': value.reserveMet,
    'hammerAt': value.hammerAt === undefined ? undefined : (value.hammerAt === null ? null : value.hammerAt.toISOString()),
    'skipped': value.skipped,
    'isDigital': value.isDigital,
  };
}

