import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceRequest {
  name?: string;
  maxPlayers?: number;
  fillTargetPct?: number;
  socialSlots?: number;
  emptyShutdownS?: number;
}

export function CreateWorldExperiencePlaceRequestFromJSON(json: any): CreateWorldExperiencePlaceRequest {
  return CreateWorldExperiencePlaceRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'maxPlayers': !exists(json, 'maxPlayers') ? undefined : json['maxPlayers'],
    'fillTargetPct': !exists(json, 'fillTargetPct') ? undefined : json['fillTargetPct'],
    'socialSlots': !exists(json, 'socialSlots') ? undefined : json['socialSlots'],
    'emptyShutdownS': !exists(json, 'emptyShutdownS') ? undefined : json['emptyShutdownS'],
  };
}

export function CreateWorldExperiencePlaceRequestToJSON(value?: CreateWorldExperiencePlaceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'maxPlayers': value.maxPlayers,
    'fillTargetPct': value.fillTargetPct,
    'socialSlots': value.socialSlots,
    'emptyShutdownS': value.emptyShutdownS,
  };
}

