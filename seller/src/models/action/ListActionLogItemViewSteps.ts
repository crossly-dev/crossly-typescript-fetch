import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemViewSteps {
  label: string;
  ok: boolean;
  reason?: string | null;
}

export function ListActionLogItemViewStepsFromJSON(json: any): ListActionLogItemViewSteps {
  return ListActionLogItemViewStepsFromJSONTyped(json, false);
}

export function ListActionLogItemViewStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'ok': json['ok'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function ListActionLogItemViewStepsToJSON(value?: ListActionLogItemViewSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'ok': value.ok,
    'reason': value.reason,
  };
}

