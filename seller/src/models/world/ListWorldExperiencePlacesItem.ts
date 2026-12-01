import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlacesItem {
  id: string;
  experienceId: string;
  name: string;
  isStart: boolean;
  maxPlayers: number;
  fillTargetPct: number;
  socialSlots: number;
  emptyShutdownS: number;
  currentVersionId?: string | null;
  /**
   * Staged rollout: this share of new joins lands on rolloutVersionId.
   */
  rolloutVersionId?: string | null;
  rolloutPercent: number;
  createdAt: string;
}

export function ListWorldExperiencePlacesItemFromJSON(json: any): ListWorldExperiencePlacesItem {
  return ListWorldExperiencePlacesItemFromJSONTyped(json, false);
}

export function ListWorldExperiencePlacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlacesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'name': json['name'],
    'isStart': json['isStart'],
    'maxPlayers': json['maxPlayers'],
    'fillTargetPct': json['fillTargetPct'],
    'socialSlots': json['socialSlots'],
    'emptyShutdownS': json['emptyShutdownS'],
    'currentVersionId': !exists(json, 'currentVersionId') ? undefined : json['currentVersionId'],
    'rolloutVersionId': !exists(json, 'rolloutVersionId') ? undefined : json['rolloutVersionId'],
    'rolloutPercent': json['rolloutPercent'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldExperiencePlacesItemToJSON(value?: ListWorldExperiencePlacesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'name': value.name,
    'isStart': value.isStart,
    'maxPlayers': value.maxPlayers,
    'fillTargetPct': value.fillTargetPct,
    'socialSlots': value.socialSlots,
    'emptyShutdownS': value.emptyShutdownS,
    'currentVersionId': value.currentVersionId,
    'rolloutVersionId': value.rolloutVersionId,
    'rolloutPercent': value.rolloutPercent,
    'createdAt': value.createdAt,
  };
}

