import { exists, mapValues } from '../../runtime.ts';
export interface GetPolicyGeneralResponseVacationAccounts {
  platform: string;
  accountSlot: number;
}

export function GetPolicyGeneralResponseVacationAccountsFromJSON(json: any): GetPolicyGeneralResponseVacationAccounts {
  return GetPolicyGeneralResponseVacationAccountsFromJSONTyped(json, false);
}

export function GetPolicyGeneralResponseVacationAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyGeneralResponseVacationAccounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
  };
}

export function GetPolicyGeneralResponseVacationAccountsToJSON(value?: GetPolicyGeneralResponseVacationAccounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'accountSlot': value.accountSlot,
  };
}

