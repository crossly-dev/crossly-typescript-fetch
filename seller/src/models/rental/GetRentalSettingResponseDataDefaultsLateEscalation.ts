import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsLateEscalation {
  afterDays: number;
  action: GetRentalSettingResponseDataDefaultsLateEscalationActionEnum;
}

export enum GetRentalSettingResponseDataDefaultsLateEscalationActionEnum {
  Fee = 'fee',
  Remind = 'remind',
  ClaimDeposit = 'claim_deposit',
  ReportNotReturned = 'report_not_returned'
}

export function GetRentalSettingResponseDataDefaultsLateEscalationFromJSON(json: any): GetRentalSettingResponseDataDefaultsLateEscalation {
  return GetRentalSettingResponseDataDefaultsLateEscalationFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsLateEscalationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsLateEscalation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'afterDays': json['afterDays'],
    'action': json['action'],
  };
}

export function GetRentalSettingResponseDataDefaultsLateEscalationToJSON(value?: GetRentalSettingResponseDataDefaultsLateEscalation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'afterDays': value.afterDays,
    'action': value.action,
  };
}

