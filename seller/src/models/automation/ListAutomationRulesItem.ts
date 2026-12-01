import { exists, mapValues } from '../../runtime.ts';
export interface ListAutomationRulesItem {
  id: string;
  userId: string;
  name: string;
  isActive: boolean;
  triggerType: string;
  triggerConfig: { [key: string]: any; };
  conditionType?: string | null;
  conditionConfig?: { [key: string]: any; } | null;
  actionType: string;
  actionConfig: { [key: string]: any; };
  platforms?: Array<string> | null;
  lastRunAt?: Date | null;
  nextRunAt?: Date | null;
  runCount: number;
  createdAt: Date;
  updatedAt: Date;
  /**
   * The workflow this rule is (open it in /v1/workflows).
   */
  workflowId: string;
}

export function ListAutomationRulesItemFromJSON(json: any): ListAutomationRulesItem {
  return ListAutomationRulesItemFromJSONTyped(json, false);
}

export function ListAutomationRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomationRulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'name': json['name'],
    'isActive': json['isActive'],
    'triggerType': json['triggerType'],
    'triggerConfig': json['triggerConfig'],
    'conditionType': !exists(json, 'conditionType') ? undefined : json['conditionType'],
    'conditionConfig': !exists(json, 'conditionConfig') ? undefined : json['conditionConfig'],
    'actionType': json['actionType'],
    'actionConfig': json['actionConfig'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : (json['lastRunAt'] === null ? null : new Date(json['lastRunAt'])),
    'nextRunAt': !exists(json, 'nextRunAt') ? undefined : (json['nextRunAt'] === null ? null : new Date(json['nextRunAt'])),
    'runCount': json['runCount'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'workflowId': json['workflowId'],
  };
}

export function ListAutomationRulesItemToJSON(value?: ListAutomationRulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'name': value.name,
    'isActive': value.isActive,
    'triggerType': value.triggerType,
    'triggerConfig': value.triggerConfig,
    'conditionType': value.conditionType,
    'conditionConfig': value.conditionConfig,
    'actionType': value.actionType,
    'actionConfig': value.actionConfig,
    'platforms': value.platforms,
    'lastRunAt': value.lastRunAt === undefined ? undefined : (value.lastRunAt === null ? null : value.lastRunAt.toISOString()),
    'nextRunAt': value.nextRunAt === undefined ? undefined : (value.nextRunAt === null ? null : value.nextRunAt.toISOString()),
    'runCount': value.runCount,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'workflowId': value.workflowId,
  };
}

