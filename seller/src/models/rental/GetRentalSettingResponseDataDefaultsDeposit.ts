import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsDeposit {
  kind: GetRentalSettingResponseDataDefaultsDepositKindEnum;
  amountCents: number;
  percentBps: number;
}

export enum GetRentalSettingResponseDataDefaultsDepositKindEnum {
  Amount = 'amount',
  Percent = 'percent'
}

export function GetRentalSettingResponseDataDefaultsDepositFromJSON(json: any): GetRentalSettingResponseDataDefaultsDeposit {
  return GetRentalSettingResponseDataDefaultsDepositFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsDepositFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsDeposit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'amountCents': json['amountCents'],
    'percentBps': json['percentBps'],
  };
}

export function GetRentalSettingResponseDataDefaultsDepositToJSON(value?: GetRentalSettingResponseDataDefaultsDeposit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'amountCents': value.amountCents,
    'percentBps': value.percentBps,
  };
}

