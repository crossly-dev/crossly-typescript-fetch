import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationSharingSchedulesItemConfig,
  ListAutomationSharingSchedulesItemConfigFromJSON,
  ListAutomationSharingSchedulesItemConfigFromJSONTyped,
  ListAutomationSharingSchedulesItemConfigToJSON,
} from './ListAutomationSharingSchedulesItemConfig.ts';

export interface ListAutomationSharingSchedulesItem {
  id: string;
  name: string;
  platform: string;
  platformName: string;
  config: ListAutomationSharingSchedulesItemConfig;
  summary: string;
  /**
   * The round times the workflow fires at.
   */
  roundTimes: Array<string>;
  /**
   * Listings per round after the daily cap.
   */
  perRound: number;
  /**
   * The workflow's `active` flag (pausing in Workflows is the same switch).
   */
  enabled: boolean;
  /**
   * Set when Crossly paused it (an account it needs disconnected).
   */
  pausedReason?: string | null;
  workflowId: string;
  lastRunAt?: string | null;
  lastRunStatus?: string | null;
  nextRunAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export function ListAutomationSharingSchedulesItemFromJSON(json: any): ListAutomationSharingSchedulesItem {
  return ListAutomationSharingSchedulesItemFromJSONTyped(json, false);
}

export function ListAutomationSharingSchedulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationSharingSchedulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'platform': json['platform'],
    'platformName': json['platformName'],
    'config': ListAutomationSharingSchedulesItemConfigFromJSON(json['config']),
    'summary': json['summary'],
    'roundTimes': json['roundTimes'],
    'perRound': json['perRound'],
    'enabled': json['enabled'],
    'pausedReason': !exists(json, 'pausedReason') ? undefined : json['pausedReason'],
    'workflowId': json['workflowId'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : json['lastRunAt'],
    'lastRunStatus': !exists(json, 'lastRunStatus') ? undefined : json['lastRunStatus'],
    'nextRunAt': !exists(json, 'nextRunAt') ? undefined : json['nextRunAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListAutomationSharingSchedulesItemToJSON(value?: ListAutomationSharingSchedulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'platform': value.platform,
    'platformName': value.platformName,
    'config': ListAutomationSharingSchedulesItemConfigToJSON(value.config),
    'summary': value.summary,
    'roundTimes': value.roundTimes,
    'perRound': value.perRound,
    'enabled': value.enabled,
    'pausedReason': value.pausedReason,
    'workflowId': value.workflowId,
    'lastRunAt': value.lastRunAt,
    'lastRunStatus': value.lastRunStatus,
    'nextRunAt': value.nextRunAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

