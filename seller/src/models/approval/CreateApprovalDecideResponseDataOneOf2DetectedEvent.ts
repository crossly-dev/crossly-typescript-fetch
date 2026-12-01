import { exists, mapValues } from '../../runtime.ts';
import {
  CreateApprovalDecideResponseDataOneOf2DetectedEventSteps,
  CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSON,
  CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSONTyped,
  CreateApprovalDecideResponseDataOneOf2DetectedEventStepsToJSON,
} from './CreateApprovalDecideResponseDataOneOf2DetectedEventSteps.ts';

export interface CreateApprovalDecideResponseDataOneOf2DetectedEvent {
  eventKind: string;
  platform?: string | null;
  ruleId?: string | null;
  ruleName?: string | null;
  steps: Array<CreateApprovalDecideResponseDataOneOf2DetectedEventSteps>;
  canConfirm: boolean;
}

export function CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSON(json: any): CreateApprovalDecideResponseDataOneOf2DetectedEvent {
  return CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOf2DetectedEvent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eventKind': json['eventKind'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'ruleName': !exists(json, 'ruleName') ? undefined : json['ruleName'],
    'steps': ((json['steps'] as Array<any>).map(CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSON)),
    'canConfirm': json['canConfirm'],
  };
}

export function CreateApprovalDecideResponseDataOneOf2DetectedEventToJSON(value?: CreateApprovalDecideResponseDataOneOf2DetectedEvent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eventKind': value.eventKind,
    'platform': value.platform,
    'ruleId': value.ruleId,
    'ruleName': value.ruleName,
    'steps': ((value.steps as Array<any>).map(CreateApprovalDecideResponseDataOneOf2DetectedEventStepsToJSON)),
    'canConfirm': value.canConfirm,
  };
}

