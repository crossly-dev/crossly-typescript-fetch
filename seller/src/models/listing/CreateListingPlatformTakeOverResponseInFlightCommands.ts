import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPlatformTakeOverResponseInFlightCommands {
  commandId: string;
  type: CreateListingPlatformTakeOverResponseInFlightCommandsTypeEnum;
  ackedAt?: string | null;
}

export enum CreateListingPlatformTakeOverResponseInFlightCommandsTypeEnum {
  Relist = 'relist',
  Delist = 'delist',
  Update = 'update'
}

export function CreateListingPlatformTakeOverResponseInFlightCommandsFromJSON(json: any): CreateListingPlatformTakeOverResponseInFlightCommands {
  return CreateListingPlatformTakeOverResponseInFlightCommandsFromJSONTyped(json, false);
}

export function CreateListingPlatformTakeOverResponseInFlightCommandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPlatformTakeOverResponseInFlightCommands {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'commandId': json['commandId'],
    'type': json['type'],
    'ackedAt': !exists(json, 'ackedAt') ? undefined : json['ackedAt'],
  };
}

export function CreateListingPlatformTakeOverResponseInFlightCommandsToJSON(value?: CreateListingPlatformTakeOverResponseInFlightCommands | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'commandId': value.commandId,
    'type': value.type,
    'ackedAt': value.ackedAt,
  };
}

