import { exists, mapValues } from '../../runtime.ts';
/**
 * The latest appeal of this target, if any; a new one is allowed only when none is open.
 */
export interface GetWorldExperienceModerationAppealResponseDataTargetsAppeal {
  id: string;
  kind: GetWorldExperienceModerationAppealResponseDataTargetsAppealKindEnum;
  actionId?: string | null;
  experienceId?: string | null;
  targetRef?: string | null;
  status: string;
  statement: string;
  evidence: Array<string>;
  decisionNote?: string | null;
  createdAt: string;
  decidedAt?: string | null;
}

export enum GetWorldExperienceModerationAppealResponseDataTargetsAppealKindEnum {
  Action = 'action',
  Version = 'version',
  Game = 'game',
  Asset = 'asset'
}

export function GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSON(json: any): GetWorldExperienceModerationAppealResponseDataTargetsAppeal {
  return GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationAppealResponseDataTargetsAppealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponseDataTargetsAppeal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'actionId': !exists(json, 'actionId') ? undefined : json['actionId'],
    'experienceId': !exists(json, 'experienceId') ? undefined : json['experienceId'],
    'targetRef': !exists(json, 'targetRef') ? undefined : json['targetRef'],
    'status': json['status'],
    'statement': json['statement'],
    'evidence': json['evidence'],
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
    'createdAt': json['createdAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function GetWorldExperienceModerationAppealResponseDataTargetsAppealToJSON(value?: GetWorldExperienceModerationAppealResponseDataTargetsAppeal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'actionId': value.actionId,
    'experienceId': value.experienceId,
    'targetRef': value.targetRef,
    'status': value.status,
    'statement': value.statement,
    'evidence': value.evidence,
    'decisionNote': value.decisionNote,
    'createdAt': value.createdAt,
    'decidedAt': value.decidedAt,
  };
}

