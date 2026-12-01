import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCollaborationsItemInvitedBy,
  ListWorldCollaborationsItemInvitedByFromJSON,
  ListWorldCollaborationsItemInvitedByFromJSONTyped,
  ListWorldCollaborationsItemInvitedByToJSON,
} from './ListWorldCollaborationsItemInvitedBy.ts';

export interface ListWorldExperienceActivityItem {
  id: string;
  placeId?: string | null;
  actor?: ListWorldCollaborationsItemInvitedBy | null;
  via: ListWorldExperienceActivityItemViaEnum;
  action: string;
  summary: string;
  targets: Array<string>;
  seqFrom?: number | null;
  seqTo?: number | null;
  revertible: boolean;
  revertedAt?: string | null;
  revertedBy?: string | null;
  createdAt: string;
}

export enum ListWorldExperienceActivityItemViaEnum {
  Api = 'api',
  System = 'system',
  Package = 'package',
  Mcp = 'mcp',
  Studio = 'studio',
  Assistant = 'assistant',
  Cli = 'cli'
}

export function ListWorldExperienceActivityItemFromJSON(json: any): ListWorldExperienceActivityItem {
  return ListWorldExperienceActivityItemFromJSONTyped(json, false);
}

export function ListWorldExperienceActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceActivityItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'actor': !exists(json, 'actor') ? undefined : ListWorldCollaborationsItemInvitedByFromJSON(json['actor']),
    'via': json['via'],
    'action': json['action'],
    'summary': json['summary'],
    'targets': json['targets'],
    'seqFrom': !exists(json, 'seqFrom') ? undefined : json['seqFrom'],
    'seqTo': !exists(json, 'seqTo') ? undefined : json['seqTo'],
    'revertible': json['revertible'],
    'revertedAt': !exists(json, 'revertedAt') ? undefined : json['revertedAt'],
    'revertedBy': !exists(json, 'revertedBy') ? undefined : json['revertedBy'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldExperienceActivityItemToJSON(value?: ListWorldExperienceActivityItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'placeId': value.placeId,
    'actor': ListWorldCollaborationsItemInvitedByToJSON(value.actor),
    'via': value.via,
    'action': value.action,
    'summary': value.summary,
    'targets': value.targets,
    'seqFrom': value.seqFrom,
    'seqTo': value.seqTo,
    'revertible': value.revertible,
    'revertedAt': value.revertedAt,
    'revertedBy': value.revertedBy,
    'createdAt': value.createdAt,
  };
}

