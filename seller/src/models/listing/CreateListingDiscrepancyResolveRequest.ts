import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingDiscrepancyResolveRequest {
  action: CreateListingDiscrepancyResolveRequestActionEnum;
}

export enum CreateListingDiscrepancyResolveRequestActionEnum {
  Relist = 'relist',
  Dismiss = 'dismiss',
  AcceptRemote = 'accept_remote',
  PushOurs = 'push_ours',
  SyncFromMaster = 'sync_from_master'
}

export function CreateListingDiscrepancyResolveRequestFromJSON(json: any): CreateListingDiscrepancyResolveRequest {
  return CreateListingDiscrepancyResolveRequestFromJSONTyped(json, false);
}

export function CreateListingDiscrepancyResolveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDiscrepancyResolveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
  };
}

export function CreateListingDiscrepancyResolveRequestToJSON(value?: CreateListingDiscrepancyResolveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
  };
}

