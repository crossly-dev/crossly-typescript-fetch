import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutIdentityResponseDataErrors {
  requirement: string;
  label: string;
  code: string;
  reason: string;
}

export function GetPayoutIdentityResponseDataErrorsFromJSON(json: any): GetPayoutIdentityResponseDataErrors {
  return GetPayoutIdentityResponseDataErrorsFromJSONTyped(json, false);
}

export function GetPayoutIdentityResponseDataErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutIdentityResponseDataErrors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requirement': json['requirement'],
    'label': json['label'],
    'code': json['code'],
    'reason': json['reason'],
  };
}

export function GetPayoutIdentityResponseDataErrorsToJSON(value?: GetPayoutIdentityResponseDataErrors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requirement': value.requirement,
    'label': value.label,
    'code': value.code,
    'reason': value.reason,
  };
}

