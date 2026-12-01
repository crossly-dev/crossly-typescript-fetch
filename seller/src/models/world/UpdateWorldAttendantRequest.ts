import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAttendantResponseDataAttendantAllowedActions,
  GetWorldAttendantResponseDataAttendantAllowedActionsFromJSON,
  GetWorldAttendantResponseDataAttendantAllowedActionsFromJSONTyped,
  GetWorldAttendantResponseDataAttendantAllowedActionsToJSON,
} from './GetWorldAttendantResponseDataAttendantAllowedActions.ts';
import {
  GetWorldAttendantResponseDataAttendantPersonality,
  GetWorldAttendantResponseDataAttendantPersonalityFromJSON,
  GetWorldAttendantResponseDataAttendantPersonalityFromJSONTyped,
  GetWorldAttendantResponseDataAttendantPersonalityToJSON,
} from './GetWorldAttendantResponseDataAttendantPersonality.ts';
import {
  UpdateWorldAttendantRequestAppearance,
  UpdateWorldAttendantRequestAppearanceFromJSON,
  UpdateWorldAttendantRequestAppearanceFromJSONTyped,
  UpdateWorldAttendantRequestAppearanceToJSON,
} from './UpdateWorldAttendantRequestAppearance.ts';
import {
  UpdateWorldAttendantRequestHours,
  UpdateWorldAttendantRequestHoursFromJSON,
  UpdateWorldAttendantRequestHoursFromJSONTyped,
  UpdateWorldAttendantRequestHoursToJSON,
} from './UpdateWorldAttendantRequestHours.ts';
import {
  UpdateWorldAttendantRequestKnowledge,
  UpdateWorldAttendantRequestKnowledgeFromJSON,
  UpdateWorldAttendantRequestKnowledgeFromJSONTyped,
  UpdateWorldAttendantRequestKnowledgeToJSON,
} from './UpdateWorldAttendantRequestKnowledge.ts';
import {
  UpdateWorldAttendantRequestLanguagesItem,
  UpdateWorldAttendantRequestLanguagesItemFromJSON,
  UpdateWorldAttendantRequestLanguagesItemFromJSONTyped,
  UpdateWorldAttendantRequestLanguagesItemToJSON,
} from './UpdateWorldAttendantRequestLanguagesItem.ts';

export interface UpdateWorldAttendantRequest {
  name: string;
  brain: UpdateWorldAttendantRequestBrainEnum;
  enabled: boolean;
  appearance: UpdateWorldAttendantRequestAppearance;
  personality: GetWorldAttendantResponseDataAttendantPersonality;
  knowledge: UpdateWorldAttendantRequestKnowledge;
  languages: Array<UpdateWorldAttendantRequestLanguagesItem>;
  hours?: UpdateWorldAttendantRequestHours | null;
  allowedActions: GetWorldAttendantResponseDataAttendantAllowedActions;
  showroomIds: Array<string>;
}

export enum UpdateWorldAttendantRequestBrainEnum {
  Rules = 'rules',
  Agent = 'agent',
  Byok = 'byok'
}

export function UpdateWorldAttendantRequestFromJSON(json: any): UpdateWorldAttendantRequest {
  return UpdateWorldAttendantRequestFromJSONTyped(json, false);
}

export function UpdateWorldAttendantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'brain': json['brain'],
    'enabled': json['enabled'],
    'appearance': UpdateWorldAttendantRequestAppearanceFromJSON(json['appearance']),
    'personality': GetWorldAttendantResponseDataAttendantPersonalityFromJSON(json['personality']),
    'knowledge': UpdateWorldAttendantRequestKnowledgeFromJSON(json['knowledge']),
    'languages': ((json['languages'] as Array<any>).map(UpdateWorldAttendantRequestLanguagesItemFromJSON)),
    'hours': !exists(json, 'hours') ? undefined : UpdateWorldAttendantRequestHoursFromJSON(json['hours']),
    'allowedActions': GetWorldAttendantResponseDataAttendantAllowedActionsFromJSON(json['allowedActions']),
    'showroomIds': json['showroomIds'],
  };
}

export function UpdateWorldAttendantRequestToJSON(value?: UpdateWorldAttendantRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'brain': value.brain,
    'enabled': value.enabled,
    'appearance': UpdateWorldAttendantRequestAppearanceToJSON(value.appearance),
    'personality': GetWorldAttendantResponseDataAttendantPersonalityToJSON(value.personality),
    'knowledge': UpdateWorldAttendantRequestKnowledgeToJSON(value.knowledge),
    'languages': ((value.languages as Array<any>).map(UpdateWorldAttendantRequestLanguagesItemToJSON)),
    'hours': UpdateWorldAttendantRequestHoursToJSON(value.hours),
    'allowedActions': GetWorldAttendantResponseDataAttendantAllowedActionsToJSON(value.allowedActions),
    'showroomIds': value.showroomIds,
  };
}

