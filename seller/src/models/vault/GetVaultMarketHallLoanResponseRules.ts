import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHallLoanResponseRules {
  maxLive: number;
  shownPerHolder: number;
  repPoints: number;
  text: string;
}

export function GetVaultMarketHallLoanResponseRulesFromJSON(json: any): GetVaultMarketHallLoanResponseRules {
  return GetVaultMarketHallLoanResponseRulesFromJSONTyped(json, false);
}

export function GetVaultMarketHallLoanResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxLive': json['maxLive'],
    'shownPerHolder': json['shownPerHolder'],
    'repPoints': json['repPoints'],
    'text': json['text'],
  };
}

export function GetVaultMarketHallLoanResponseRulesToJSON(value?: GetVaultMarketHallLoanResponseRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxLive': value.maxLive,
    'shownPerHolder': value.shownPerHolder,
    'repPoints': value.repPoints,
    'text': value.text,
  };
}

