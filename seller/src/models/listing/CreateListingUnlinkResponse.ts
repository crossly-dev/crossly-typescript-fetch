import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingUnlinkResponse {
  listingId: string;
  platform?: string | null;
  externalId?: string | null;
  unlinkedBy: CreateListingUnlinkResponseUnlinkedByEnum;
  /**
   * See ListingUnlinkedPayload.reason (always set by the api).
   */
  reason?: CreateListingUnlinkResponseReasonEnum;
  unlinkedAt: string;
  /**
   * Pending commands cancelled by the unlink.
   */
  cancelledCommands: number;
  /**
   * relayed → the platform row is kept but Crossly cannot act on it until the
   * seller connects that platform: 'not_connected'. direct → 'connected'.
   */
  platformConnection: CreateListingUnlinkResponsePlatformConnectionEnum;
}

export enum CreateListingUnlinkResponseUnlinkedByEnum {
  App = 'app',
  Seller = 'seller'
}/**
*/
export enum CreateListingUnlinkResponseReasonEnum {
  Unlinked = 'unlinked',
  TakenOver = 'taken_over',
  Recloned = 'recloned'
}/**
*/
export enum CreateListingUnlinkResponsePlatformConnectionEnum {
  Connected = 'connected',
  NotConnected = 'not_connected'
}

export function CreateListingUnlinkResponseFromJSON(json: any): CreateListingUnlinkResponse {
  return CreateListingUnlinkResponseFromJSONTyped(json, false);
}

export function CreateListingUnlinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingUnlinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'unlinkedBy': json['unlinkedBy'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'unlinkedAt': json['unlinkedAt'],
    'cancelledCommands': json['cancelledCommands'],
    'platformConnection': json['platformConnection'],
  };
}

export function CreateListingUnlinkResponseToJSON(value?: CreateListingUnlinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'platform': value.platform,
    'externalId': value.externalId,
    'unlinkedBy': value.unlinkedBy,
    'reason': value.reason,
    'unlinkedAt': value.unlinkedAt,
    'cancelledCommands': value.cancelledCommands,
    'platformConnection': value.platformConnection,
  };
}

