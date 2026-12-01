import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityResponseDataNextItemsActionsItem,
  GetAutomationActivityResponseDataNextItemsActionsItemFromJSON,
  GetAutomationActivityResponseDataNextItemsActionsItemFromJSONTyped,
  GetAutomationActivityResponseDataNextItemsActionsItemToJSON,
} from './GetAutomationActivityResponseDataNextItemsActionsItem.ts';

export interface GetAutomationActivityResponseDataNextItems {
  workflowId: string;
  workflowName: string;
  nodeId: string;
  /**
   * 'schedule' | 'scan'.
   */
  source: string;
  actions: Array<GetAutomationActivityResponseDataNextItemsActionsItem>;
  /**
   * The next fires, soonest first (a schedule lists up to three; a scan its next look).
   */
  fires: Array<string>;
  lastFiredAt?: string | null;
}

export function GetAutomationActivityResponseDataNextItemsFromJSON(json: any): GetAutomationActivityResponseDataNextItems {
  return GetAutomationActivityResponseDataNextItemsFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseDataNextItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataNextItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'workflowId': json['workflowId'],
    'workflowName': json['workflowName'],
    'nodeId': json['nodeId'],
    'source': json['source'],
    'actions': ((json['actions'] as Array<any>).map(GetAutomationActivityResponseDataNextItemsActionsItemFromJSON)),
    'fires': json['fires'],
    'lastFiredAt': !exists(json, 'lastFiredAt') ? undefined : json['lastFiredAt'],
  };
}

export function GetAutomationActivityResponseDataNextItemsToJSON(value?: GetAutomationActivityResponseDataNextItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'workflowId': value.workflowId,
    'workflowName': value.workflowName,
    'nodeId': value.nodeId,
    'source': value.source,
    'actions': ((value.actions as Array<any>).map(GetAutomationActivityResponseDataNextItemsActionsItemToJSON)),
    'fires': value.fires,
    'lastFiredAt': value.lastFiredAt,
  };
}

