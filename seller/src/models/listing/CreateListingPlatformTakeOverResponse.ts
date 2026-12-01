import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingPlatformTakeOverResponseInFlightCommands,
  CreateListingPlatformTakeOverResponseInFlightCommandsFromJSON,
  CreateListingPlatformTakeOverResponseInFlightCommandsFromJSONTyped,
  CreateListingPlatformTakeOverResponseInFlightCommandsToJSON,
} from './CreateListingPlatformTakeOverResponseInFlightCommands.ts';

export interface CreateListingPlatformTakeOverResponse {
  listingId: string;
  platform: string;
  externalId: string;
  mode: CreateListingPlatformTakeOverResponseModeEnum;
  outcome: string;
  /**
   * Open commands withdrawn from the app (command.cancelled).
   */
  cancelledCommands: number;
  /**
   * Of those, the ones the app had already acked (the seller confirmed over them).
   */
  inFlightCommands: Array<CreateListingPlatformTakeOverResponseInFlightCommands>;
  /**
   * Withdrawn commands Crossly re-issued itself (e.g. a pending delist now runs directly).
   */
  reissued: number;
  /**
   * eBay only: the item's listing model as Crossly classified it.
   */
  ebayModel?: CreateListingPlatformTakeOverResponseEbayModelEnum;
  /**
   * Orders on this row now handled directly (address fetches queued).
   */
  ordersSwitched: number;
}

export enum CreateListingPlatformTakeOverResponseModeEnum {
  Full = 'full',
  Direct = 'direct'
}/**
*/
export enum CreateListingPlatformTakeOverResponseEbayModelEnum {
  Unknown = 'unknown',
  Trading = 'trading',
  InventoryOwn = 'inventory_own',
  InventoryForeign = 'inventory_foreign'
}

export function CreateListingPlatformTakeOverResponseFromJSON(json: any): CreateListingPlatformTakeOverResponse {
  return CreateListingPlatformTakeOverResponseFromJSONTyped(json, false);
}

export function CreateListingPlatformTakeOverResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPlatformTakeOverResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'platform': json['platform'],
    'externalId': json['externalId'],
    'mode': json['mode'],
    'outcome': json['outcome'],
    'cancelledCommands': json['cancelledCommands'],
    'inFlightCommands': ((json['inFlightCommands'] as Array<any>).map(CreateListingPlatformTakeOverResponseInFlightCommandsFromJSON)),
    'reissued': json['reissued'],
    'ebayModel': !exists(json, 'ebayModel') ? undefined : json['ebayModel'],
    'ordersSwitched': json['ordersSwitched'],
  };
}

export function CreateListingPlatformTakeOverResponseToJSON(value?: CreateListingPlatformTakeOverResponse | null): any {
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
    'mode': value.mode,
    'outcome': value.outcome,
    'cancelledCommands': value.cancelledCommands,
    'inFlightCommands': ((value.inFlightCommands as Array<any>).map(CreateListingPlatformTakeOverResponseInFlightCommandsToJSON)),
    'reissued': value.reissued,
    'ebayModel': value.ebayModel,
    'ordersSwitched': value.ordersSwitched,
  };
}

