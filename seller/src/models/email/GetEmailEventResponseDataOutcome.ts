import { exists, mapValues } from '../../runtime.ts';
import {
  GetEmailEventResponseDataOutcomeRef,
  GetEmailEventResponseDataOutcomeRefFromJSON,
  GetEmailEventResponseDataOutcomeRefFromJSONTyped,
  GetEmailEventResponseDataOutcomeRefToJSON,
} from './GetEmailEventResponseDataOutcomeRef.ts';

export interface GetEmailEventResponseDataOutcome {
  kind: GetEmailEventResponseDataOutcomeKindEnum;
  label: string;
  reason?: string | null;
  ref?: GetEmailEventResponseDataOutcomeRef | null;
}

export enum GetEmailEventResponseDataOutcomeKindEnum {
  Dismissed = 'dismissed',
  Failed = 'failed',
  Matched = 'matched',
  Acted = 'acted',
  Ignored = 'ignored',
  Waiting = 'waiting',
  ToldYou = 'told_you',
  Logged = 'logged',
  NotRecognised = 'not_recognised',
  Processing = 'processing'
}

export function GetEmailEventResponseDataOutcomeFromJSON(json: any): GetEmailEventResponseDataOutcome {
  return GetEmailEventResponseDataOutcomeFromJSONTyped(json, false);
}

export function GetEmailEventResponseDataOutcomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseDataOutcome {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'ref': !exists(json, 'ref') ? undefined : GetEmailEventResponseDataOutcomeRefFromJSON(json['ref']),
  };
}

export function GetEmailEventResponseDataOutcomeToJSON(value?: GetEmailEventResponseDataOutcome | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'reason': value.reason,
    'ref': GetEmailEventResponseDataOutcomeRefToJSON(value.ref),
  };
}

