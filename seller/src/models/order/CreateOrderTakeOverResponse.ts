import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingPlatformTakeOverResponseInFlightCommands,
  CreateListingPlatformTakeOverResponseInFlightCommandsFromJSON,
  CreateListingPlatformTakeOverResponseInFlightCommandsFromJSONTyped,
  CreateListingPlatformTakeOverResponseInFlightCommandsToJSON,
} from '../listing/CreateListingPlatformTakeOverResponseInFlightCommands.ts';

export interface CreateOrderTakeOverResponse {
  orderId: string;
  listingId: string;
  platform: string;
  externalId: string;
  mode: CreateOrderTakeOverResponseModeEnum;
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
  ebayModel?: CreateOrderTakeOverResponseEbayModelEnum;
  /**
   * Orders on this row now handled directly (address fetches queued).
   */
  ordersSwitched: number;
}

export enum CreateOrderTakeOverResponseModeEnum {
  Full = 'full',
  Direct = 'direct'
}/**
*/
export enum CreateOrderTakeOverResponseEbayModelEnum {
  Unknown = 'unknown',
  Trading = 'trading',
  InventoryOwn = 'inventory_own',
  InventoryForeign = 'inventory_foreign'
}

export function CreateOrderTakeOverResponseFromJSON(json: any): CreateOrderTakeOverResponse {
  return CreateOrderTakeOverResponseFromJSONTyped(json, false);
}

export function CreateOrderTakeOverResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderTakeOverResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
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

export function CreateOrderTakeOverResponseToJSON(value?: CreateOrderTakeOverResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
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

