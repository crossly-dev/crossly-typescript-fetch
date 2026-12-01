import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorItemWearablesItemChecksChecks {
  key: string;
  label: string;
  pass: boolean;
  detail: string;
}

export function ListCreatorItemWearablesItemChecksChecksFromJSON(json: any): ListCreatorItemWearablesItemChecksChecks {
  return ListCreatorItemWearablesItemChecksChecksFromJSONTyped(json, false);
}

export function ListCreatorItemWearablesItemChecksChecksFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItemChecksChecks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'pass': json['pass'],
    'detail': json['detail'],
  };
}

export function ListCreatorItemWearablesItemChecksChecksToJSON(value?: ListCreatorItemWearablesItemChecksChecks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'pass': value.pass,
    'detail': value.detail,
  };
}

