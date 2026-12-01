import { exists, mapValues } from '../../runtime.ts';
export interface GetAccountDeletionStatusResponsePending {
  id: string;
  requestedAt: Date;
  scheduledFor: Date;
  /**
   * Set when the account was found in use: it waits for a re-confirmation.
   */
  pausedAt?: Date | null;
  pauseReason?: string | null;
  /**
   * What the cascade will take.
   */
  listingCount: number;
  inventoryCount: number;
}

export function GetAccountDeletionStatusResponsePendingFromJSON(json: any): GetAccountDeletionStatusResponsePending {
  return GetAccountDeletionStatusResponsePendingFromJSONTyped(json, false);
}

export function GetAccountDeletionStatusResponsePendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountDeletionStatusResponsePending {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'requestedAt': (new Date(json['requestedAt'])),
    'scheduledFor': (new Date(json['scheduledFor'])),
    'pausedAt': !exists(json, 'pausedAt') ? undefined : (json['pausedAt'] === null ? null : new Date(json['pausedAt'])),
    'pauseReason': !exists(json, 'pauseReason') ? undefined : json['pauseReason'],
    'listingCount': json['listingCount'],
    'inventoryCount': json['inventoryCount'],
  };
}

export function GetAccountDeletionStatusResponsePendingToJSON(value?: GetAccountDeletionStatusResponsePending | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'requestedAt': (value.requestedAt.toISOString()),
    'scheduledFor': (value.scheduledFor.toISOString()),
    'pausedAt': value.pausedAt === undefined ? undefined : (value.pausedAt === null ? null : value.pausedAt.toISOString()),
    'pauseReason': value.pauseReason,
    'listingCount': value.listingCount,
    'inventoryCount': value.inventoryCount,
  };
}

