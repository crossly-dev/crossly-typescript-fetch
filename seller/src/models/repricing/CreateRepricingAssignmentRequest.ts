import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRepricingAssignmentRequestScope,
  CreateRepricingAssignmentRequestScopeFromJSON,
  CreateRepricingAssignmentRequestScopeFromJSONTyped,
  CreateRepricingAssignmentRequestScopeToJSON,
} from './CreateRepricingAssignmentRequestScope.ts';

export interface CreateRepricingAssignmentRequest {
  scope: CreateRepricingAssignmentRequestScope;
  strategy: CreateRepricingAssignmentRequestStrategyEnum;
  name?: string;
  params?: { [key: string]: any; };
  floorCents?: number | null;
  breakEvenFloor?: boolean;
  approvalMode?: CreateRepricingAssignmentRequestApprovalModeEnum;
  checkEveryHours?: number;
  enabled?: boolean;
}

export enum CreateRepricingAssignmentRequestStrategyEnum {
  UndercutLowest = 'undercut_lowest',
  MatchMarket = 'match_market',
  ScheduledDecay = 'scheduled_decay',
  RaiseBack = 'raise_back',
  SoldMedian = 'sold_median'
}/**
*/
export enum CreateRepricingAssignmentRequestApprovalModeEnum {
  Auto = 'auto',
  Ask = 'ask'
}

export function CreateRepricingAssignmentRequestFromJSON(json: any): CreateRepricingAssignmentRequest {
  return CreateRepricingAssignmentRequestFromJSONTyped(json, false);
}

export function CreateRepricingAssignmentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepricingAssignmentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scope': CreateRepricingAssignmentRequestScopeFromJSON(json['scope']),
    'strategy': json['strategy'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'params': !exists(json, 'params') ? undefined : json['params'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'breakEvenFloor': !exists(json, 'breakEvenFloor') ? undefined : json['breakEvenFloor'],
    'approvalMode': !exists(json, 'approvalMode') ? undefined : json['approvalMode'],
    'checkEveryHours': !exists(json, 'checkEveryHours') ? undefined : json['checkEveryHours'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function CreateRepricingAssignmentRequestToJSON(value?: CreateRepricingAssignmentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scope': CreateRepricingAssignmentRequestScopeToJSON(value.scope),
    'strategy': value.strategy,
    'name': value.name,
    'params': value.params,
    'floorCents': value.floorCents,
    'breakEvenFloor': value.breakEvenFloor,
    'approvalMode': value.approvalMode,
    'checkEveryHours': value.checkEveryHours,
    'enabled': value.enabled,
  };
}

