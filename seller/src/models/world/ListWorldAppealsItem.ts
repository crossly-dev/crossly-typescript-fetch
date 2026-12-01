import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldAppealsItem {
  id: string;
  kind: ListWorldAppealsItemKindEnum;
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

export enum ListWorldAppealsItemKindEnum {
  Action = 'action',
  Version = 'version',
  Game = 'game',
  Asset = 'asset'
}

export function ListWorldAppealsItemFromJSON(json: any): ListWorldAppealsItem {
  return ListWorldAppealsItemFromJSONTyped(json, false);
}

export function ListWorldAppealsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAppealsItem {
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

export function ListWorldAppealsItemToJSON(value?: ListWorldAppealsItem | null): any {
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

