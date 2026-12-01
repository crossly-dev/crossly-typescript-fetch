import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingEventResponseError {
  code: CreateListingEventResponseErrorCodeEnum;
  message: string;
}

export enum CreateListingEventResponseErrorCodeEnum {
  AppTokenRequired = 'app_token_required',
  PlatformNotSupported = 'platform_not_supported',
  ItemNotFound = 'item_not_found',
  ItemNotActive = 'item_not_active',
  ItemNotOwned = 'item_not_owned',
  SnapshotRequired = 'snapshot_required',
  ManagedByAnotherApp = 'managed_by_another_app',
  ListingPlatformConflict = 'listing_platform_conflict',
  ExternalIdLinkedElsewhere = 'external_id_linked_elsewhere',
  ListingNotFound = 'listing_not_found',
  ListingNotManaged = 'listing_not_managed',
  NotManagingApp = 'not_managing_app',
  ListingManagedElsewhere = 'listing_managed_elsewhere',
  EventInvalid = 'event_invalid',
  CommandNotFound = 'command_not_found',
  CommandStateConflict = 'command_state_conflict',
  OrderNotFound = 'order_not_found',
  CompletionInvalid = 'completion_invalid',
  PlatformUnavailable = 'platform_unavailable'
}

export function CreateListingEventResponseErrorFromJSON(json: any): CreateListingEventResponseError {
  return CreateListingEventResponseErrorFromJSONTyped(json, false);
}

export function CreateListingEventResponseErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventResponseError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'message': json['message'],
  };
}

export function CreateListingEventResponseErrorToJSON(value?: CreateListingEventResponseError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'message': value.message,
  };
}

