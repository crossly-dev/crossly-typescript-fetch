import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWorkEarningResponseDataConnect {
  status: string;
  needsOnboarding: boolean;
}

export function GetWorldWorkEarningResponseDataConnectFromJSON(json: any): GetWorldWorkEarningResponseDataConnect {
  return GetWorldWorkEarningResponseDataConnectFromJSONTyped(json, false);
}

export function GetWorldWorkEarningResponseDataConnectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkEarningResponseDataConnect {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'needsOnboarding': json['needsOnboarding'],
  };
}

export function GetWorldWorkEarningResponseDataConnectToJSON(value?: GetWorldWorkEarningResponseDataConnect | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'needsOnboarding': value.needsOnboarding,
  };
}

