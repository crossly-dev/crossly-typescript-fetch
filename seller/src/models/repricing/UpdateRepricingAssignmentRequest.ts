import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateRepricingAssignmentRequestScope,
  UpdateRepricingAssignmentRequestScopeFromJSON,
  UpdateRepricingAssignmentRequestScopeFromJSONTyped,
  UpdateRepricingAssignmentRequestScopeToJSON,
} from './UpdateRepricingAssignmentRequestScope.ts';

export interface UpdateRepricingAssignmentRequest {
  name?: string;
  scope?: UpdateRepricingAssignmentRequestScope;
  strategy?: UpdateRepricingAssignmentRequestStrategyEnum;
  params?: { [key: string]: any; };
  floorCents?: number | null;
  breakEvenFloor?: boolean;
  approvalMode?: UpdateRepricingAssignmentRequestApprovalModeEnum;
  checkEveryHours?: number;
  enabled?: boolean;
}

export enum UpdateRepricingAssignmentRequestStrategyEnum {
  UndercutLowest = 'undercut_lowest',
  MatchMarket = 'match_market',
  ScheduledDecay = 'scheduled_decay',
  RaiseBack = 'raise_back',
  SoldMedian = 'sold_median'
}/**
*/
export enum UpdateRepricingAssignmentRequestApprovalModeEnum {
  Auto = 'auto',
  Ask = 'ask'
}

export function UpdateRepricingAssignmentRequestFromJSON(json: any): UpdateRepricingAssignmentRequest {
  return UpdateRepricingAssignmentRequestFromJSONTyped(json, false);
}

export function UpdateRepricingAssignmentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRepricingAssignmentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'scope': !exists(json, 'scope') ? undefined : UpdateRepricingAssignmentRequestScopeFromJSON(json['scope']),
    'strategy': !exists(json, 'strategy') ? undefined : json['strategy'],
    'params': !exists(json, 'params') ? undefined : json['params'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'breakEvenFloor': !exists(json, 'breakEvenFloor') ? undefined : json['breakEvenFloor'],
    'approvalMode': !exists(json, 'approvalMode') ? undefined : json['approvalMode'],
    'checkEveryHours': !exists(json, 'checkEveryHours') ? undefined : json['checkEveryHours'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function UpdateRepricingAssignmentRequestToJSON(value?: UpdateRepricingAssignmentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'scope': UpdateRepricingAssignmentRequestScopeToJSON(value.scope),
    'strategy': value.strategy,
    'params': value.params,
    'floorCents': value.floorCents,
    'breakEvenFloor': value.breakEvenFloor,
    'approvalMode': value.approvalMode,
    'checkEveryHours': value.checkEveryHours,
    'enabled': value.enabled,
  };
}

