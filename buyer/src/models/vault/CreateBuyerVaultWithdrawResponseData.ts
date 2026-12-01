import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerVaultWithdrawResponseData {
  ok: boolean;
  feeCents: number;
}

export function CreateBuyerVaultWithdrawResponseDataFromJSON(json: any): CreateBuyerVaultWithdrawResponseData {
  return CreateBuyerVaultWithdrawResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerVaultWithdrawResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultWithdrawResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'feeCents': json['feeCents'],
  };
}

export function CreateBuyerVaultWithdrawResponseDataToJSON(value?: CreateBuyerVaultWithdrawResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'feeCents': value.feeCents,
  };
}

