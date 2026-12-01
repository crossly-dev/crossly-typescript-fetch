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
  GetWorldAttendantResponseDataAttendantPersonality,
  GetWorldAttendantResponseDataAttendantPersonalityFromJSON,
  GetWorldAttendantResponseDataAttendantPersonalityFromJSONTyped,
  GetWorldAttendantResponseDataAttendantPersonalityToJSON,
} from './GetWorldAttendantResponseDataAttendantPersonality.ts';
import {
  UpdateWorldAttendantRequestKnowledge,
  UpdateWorldAttendantRequestKnowledgeFromJSON,
  UpdateWorldAttendantRequestKnowledgeFromJSONTyped,
  UpdateWorldAttendantRequestKnowledgeToJSON,
} from './UpdateWorldAttendantRequestKnowledge.ts';
import {
  UpdateWorldAttendantResponseDataHours,
  UpdateWorldAttendantResponseDataHoursFromJSON,
  UpdateWorldAttendantResponseDataHoursFromJSONTyped,
  UpdateWorldAttendantResponseDataHoursToJSON,
} from './UpdateWorldAttendantResponseDataHours.ts';
import {
  UpdateWorldAttendantResponseDataLanguagesItem,
  UpdateWorldAttendantResponseDataLanguagesItemFromJSON,
  UpdateWorldAttendantResponseDataLanguagesItemFromJSONTyped,
  UpdateWorldAttendantResponseDataLanguagesItemToJSON,
} from './UpdateWorldAttendantResponseDataLanguagesItem.ts';

export interface UpdateWorldAttendantResponseData {
  id: string;
  storefrontId?: string | null;
  createdAt: string;
  updatedAt: string;
  name: string;
  brain: UpdateWorldAttendantResponseDataBrainEnum;
  enabled: boolean;
  appearance: GetWorldAttendantResponseDataAttendantAppearance;
  personality: GetWorldAttendantResponseDataAttendantPersonality;
  knowledge: UpdateWorldAttendantRequestKnowledge;
  languages: Array<UpdateWorldAttendantResponseDataLanguagesItem>;
  hours?: UpdateWorldAttendantResponseDataHours | null;
  allowedActions: GetWorldAttendantResponseDataAttendantAllowedActions;
  /**
   * The showrooms (spatial_scenes ids) it stands in.
   */
  showroomIds: Array<string>;
}

export enum UpdateWorldAttendantResponseDataBrainEnum {
  Rules = 'rules',
  Agent = 'agent',
  Byok = 'byok'
}

export function UpdateWorldAttendantResponseDataFromJSON(json: any): UpdateWorldAttendantResponseData {
  return UpdateWorldAttendantResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldAttendantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantResponseData {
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
    'knowledge': UpdateWorldAttendantRequestKnowledgeFromJSON(json['knowledge']),
    'languages': ((json['languages'] as Array<any>).map(UpdateWorldAttendantResponseDataLanguagesItemFromJSON)),
    'hours': !exists(json, 'hours') ? undefined : UpdateWorldAttendantResponseDataHoursFromJSON(json['hours']),
    'allowedActions': GetWorldAttendantResponseDataAttendantAllowedActionsFromJSON(json['allowedActions']),
    'showroomIds': json['showroomIds'],
  };
}

export function UpdateWorldAttendantResponseDataToJSON(value?: UpdateWorldAttendantResponseData | null): any {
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
    'knowledge': UpdateWorldAttendantRequestKnowledgeToJSON(value.knowledge),
    'languages': ((value.languages as Array<any>).map(UpdateWorldAttendantResponseDataLanguagesItemToJSON)),
    'hours': UpdateWorldAttendantResponseDataHoursToJSON(value.hours),
    'allowedActions': GetWorldAttendantResponseDataAttendantAllowedActionsToJSON(value.allowedActions),
    'showroomIds': value.showroomIds,
  };
}

