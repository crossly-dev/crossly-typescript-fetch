import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAttendantResponseDataAttendantAllowedActions,
  GetWorldAttendantResponseDataAttendantAllowedActionsFromJSON,
  GetWorldAttendantResponseDataAttendantAllowedActionsFromJSONTyped,
  GetWorldAttendantResponseDataAttendantAllowedActionsToJSON,
} from './GetWorldAttendantResponseDataAttendantAllowedActions.ts';
import {
  GetWorldAttendantResponseDataAttendantAppearance,
  GetWorldAttendantResponseDataAttendantAppearanceFromJSON,
  GetWorldAttendantResponseDataAttendantAppearanceFromJSONTyped,
  GetWorldAttendantResponseDataAttendantAppearanceToJSON,
} from './GetWorldAttendantResponseDataAttendantAppearance.ts';
import {
  GetWorldAttendantResponseDataAttendantHours,
  GetWorldAttendantResponseDataAttendantHoursFromJSON,
  GetWorldAttendantResponseDataAttendantHoursFromJSONTyped,
  GetWorldAttendantResponseDataAttendantHoursToJSON,
} from './GetWorldAttendantResponseDataAttendantHours.ts';
import {
  GetWorldAttendantResponseDataAttendantKnowledge,
  GetWorldAttendantResponseDataAttendantKnowledgeFromJSON,
  GetWorldAttendantResponseDataAttendantKnowledgeFromJSONTyped,
  GetWorldAttendantResponseDataAttendantKnowledgeToJSON,
} from './GetWorldAttendantResponseDataAttendantKnowledge.ts';
import {
  GetWorldAttendantResponseDataAttendantLanguagesItem,
  GetWorldAttendantResponseDataAttendantLanguagesItemFromJSON,
  GetWorldAttendantResponseDataAttendantLanguagesItemFromJSONTyped,
  GetWorldAttendantResponseDataAttendantLanguagesItemToJSON,
} from './GetWorldAttendantResponseDataAttendantLanguagesItem.ts';
import {
  GetWorldAttendantResponseDataAttendantPersonality,
  GetWorldAttendantResponseDataAttendantPersonalityFromJSON,
  GetWorldAttendantResponseDataAttendantPersonalityFromJSONTyped,
  GetWorldAttendantResponseDataAttendantPersonalityToJSON,
} from './GetWorldAttendantResponseDataAttendantPersonality.ts';

export interface GetWorldAttendantResponseDataAttendant {
  id: string;
  storefrontId?: string | null;
  createdAt: string;
  updatedAt: string;
  name: string;
  brain: GetWorldAttendantResponseDataAttendantBrainEnum;
  enabled: boolean;
  appearance: GetWorldAttendantResponseDataAttendantAppearance;
  personality: GetWorldAttendantResponseDataAttendantPersonality;
  knowledge: GetWorldAttendantResponseDataAttendantKnowledge;
  languages: Array<GetWorldAttendantResponseDataAttendantLanguagesItem>;
  hours?: GetWorldAttendantResponseDataAttendantHours | null;
  allowedActions: GetWorldAttendantResponseDataAttendantAllowedActions;
  /**
   * The showrooms (spatial_scenes ids) it stands in.
   */
  showroomIds: Array<string>;
}

export enum GetWorldAttendantResponseDataAttendantBrainEnum {
  Rules = 'rules',
  Agent = 'agent',
  Byok = 'byok'
}

export function GetWorldAttendantResponseDataAttendantFromJSON(json: any): GetWorldAttendantResponseDataAttendant {
  return GetWorldAttendantResponseDataAttendantFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendant {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'name': json['name'],
    'brain': json['brain'],
    'enabled': json['enabled'],
    'appearance': GetWorldAttendantResponseDataAttendantAppearanceFromJSON(json['appearance']),
    'personality': GetWorldAttendantResponseDataAttendantPersonalityFromJSON(json['personality']),
    'knowledge': GetWorldAttendantResponseDataAttendantKnowledgeFromJSON(json['knowledge']),
    'languages': ((json['languages'] as Array<any>).map(GetWorldAttendantResponseDataAttendantLanguagesItemFromJSON)),
    'hours': !exists(json, 'hours') ? undefined : GetWorldAttendantResponseDataAttendantHoursFromJSON(json['hours']),
    'allowedActions': GetWorldAttendantResponseDataAttendantAllowedActionsFromJSON(json['allowedActions']),
    'showroomIds': json['showroomIds'],
  };
}

export function GetWorldAttendantResponseDataAttendantToJSON(value?: GetWorldAttendantResponseDataAttendant | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'name': value.name,
    'brain': value.brain,
    'enabled': value.enabled,
    'appearance': GetWorldAttendantResponseDataAttendantAppearanceToJSON(value.appearance),
    'personality': GetWorldAttendantResponseDataAttendantPersonalityToJSON(value.personality),
    'knowledge': GetWorldAttendantResponseDataAttendantKnowledgeToJSON(value.knowledge),
    'languages': ((value.languages as Array<any>).map(GetWorldAttendantResponseDataAttendantLanguagesItemToJSON)),
    'hours': GetWorldAttendantResponseDataAttendantHoursToJSON(value.hours),
    'allowedActions': GetWorldAttendantResponseDataAttendantAllowedActionsToJSON(value.allowedActions),
    'showroomIds': value.showroomIds,
  };
}

