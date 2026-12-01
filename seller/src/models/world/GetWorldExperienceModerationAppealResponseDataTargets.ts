import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceModerationAppealResponseDataTargetsAppeal,
  GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSON,
  GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSONTyped,
  GetWorldExperienceModerationAppealResponseDataTargetsAppealToJSON,
} from './GetWorldExperienceModerationAppealResponseDataTargetsAppeal.ts';

export interface GetWorldExperienceModerationAppealResponseDataTargets {
  kind: GetWorldExperienceModerationAppealResponseDataTargetsKindEnum;
  /**
   * action: the action id · game: the game id · version: the publish request id · asset: the sha256.
   */
  targetId: string;
  title: string;
  detail: string;
  decidedAt: string;
  appealableUntil: string;
  appeal?: GetWorldExperienceModerationAppealResponseDataTargetsAppeal | null;
}

export enum GetWorldExperienceModerationAppealResponseDataTargetsKindEnum {
  Action = 'action',
  Version = 'version',
  Game = 'game',
  Asset = 'asset'
}

export function GetWorldExperienceModerationAppealResponseDataTargetsFromJSON(json: any): GetWorldExperienceModerationAppealResponseDataTargets {
  return GetWorldExperienceModerationAppealResponseDataTargetsFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationAppealResponseDataTargetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponseDataTargets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'targetId': json['targetId'],
    'title': json['title'],
    'detail': json['detail'],
    'decidedAt': json['decidedAt'],
    'appealableUntil': json['appealableUntil'],
    'appeal': !exists(json, 'appeal') ? undefined : GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSON(json['appeal']),
  };
}

export function GetWorldExperienceModerationAppealResponseDataTargetsToJSON(value?: GetWorldExperienceModerationAppealResponseDataTargets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'targetId': value.targetId,
    'title': value.title,
    'detail': value.detail,
    'decidedAt': value.decidedAt,
    'appealableUntil': value.appealableUntil,
    'appeal': GetWorldExperienceModerationAppealResponseDataTargetsAppealToJSON(value.appeal),
  };
}

