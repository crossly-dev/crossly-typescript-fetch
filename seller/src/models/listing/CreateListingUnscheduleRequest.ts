import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingUnscheduleRequest {
  verb?: CreateListingUnscheduleRequestVerbEnum;
  actionId?: string;
}

export enum CreateListingUnscheduleRequestVerbEnum {
  Publish = 'publish',
  Delist = 'delist',
  Relist = 'relist'
}

export function CreateListingUnscheduleRequestFromJSON(json: any): CreateListingUnscheduleRequest {
  return CreateListingUnscheduleRequestFromJSONTyped(json, false);
}

export function CreateListingUnscheduleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingUnscheduleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verb': !exists(json, 'verb') ? undefined : json['verb'],
    'actionId': !exists(json, 'actionId') ? undefined : json['actionId'],
  };
}

export function CreateListingUnscheduleRequestToJSON(value?: CreateListingUnscheduleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verb': value.verb,
    'actionId': value.actionId,
  };
}

