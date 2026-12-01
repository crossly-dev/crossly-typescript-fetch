import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialAuctionRoomBidRequest {
  amountCents: any | null;
  /**
   * Which lot the bidder MEANT.
   * 
   * Optional, and when present it is checked against the session's
   * `current_lot_id` rather than used in its place — a caller holding a lot id
   * from a catalogue read taken thirty seconds ago would otherwise bid on an
   * item the auctioneer has already left. Omitting it accepts the rostrum's
   * answer, which is what a client that trusts its stream should do.
   */
  lotId?: string;
}

export function CreateSpatialAuctionRoomBidRequestFromJSON(json: any): CreateSpatialAuctionRoomBidRequest {
  return CreateSpatialAuctionRoomBidRequestFromJSONTyped(json, false);
}

export function CreateSpatialAuctionRoomBidRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialAuctionRoomBidRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'lotId': !exists(json, 'lotId') ? undefined : json['lotId'],
  };
}

export function CreateSpatialAuctionRoomBidRequestToJSON(value?: CreateSpatialAuctionRoomBidRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'lotId': value.lotId,
  };
}

