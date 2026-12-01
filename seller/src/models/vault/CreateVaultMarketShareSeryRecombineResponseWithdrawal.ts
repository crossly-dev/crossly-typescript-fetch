import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryRecombineResponseWithdrawal {
  feeCents: number;
  earlyWithdrawCents: number;
}

export function CreateVaultMarketShareSeryRecombineResponseWithdrawalFromJSON(json: any): CreateVaultMarketShareSeryRecombineResponseWithdrawal {
  return CreateVaultMarketShareSeryRecombineResponseWithdrawalFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryRecombineResponseWithdrawalFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRecombineResponseWithdrawal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'feeCents': json['feeCents'],
    'earlyWithdrawCents': json['earlyWithdrawCents'],
  };
}

export function CreateVaultMarketShareSeryRecombineResponseWithdrawalToJSON(value?: CreateVaultMarketShareSeryRecombineResponseWithdrawal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'feeCents': value.feeCents,
    'earlyWithdrawCents': value.earlyWithdrawCents,
  };
}

