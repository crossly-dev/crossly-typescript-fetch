import { exists, mapValues } from '../../runtime.ts';
import {
  GetPayoutWalletResponseDataOneOf1Schedule,
  GetPayoutWalletResponseDataOneOf1ScheduleFromJSON,
  GetPayoutWalletResponseDataOneOf1ScheduleFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1ScheduleToJSON,
} from './GetPayoutWalletResponseDataOneOf1Schedule.ts';

export interface UpdatePayoutScheduleResponseData {
  schedule: GetPayoutWalletResponseDataOneOf1Schedule;
}

export function UpdatePayoutScheduleResponseDataFromJSON(json: any): UpdatePayoutScheduleResponseData {
  return UpdatePayoutScheduleResponseDataFromJSONTyped(json, false);
}

export function UpdatePayoutScheduleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePayoutScheduleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'schedule': GetPayoutWalletResponseDataOneOf1ScheduleFromJSON(json['schedule']),
  };
}

export function UpdatePayoutScheduleResponseDataToJSON(value?: UpdatePayoutScheduleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'schedule': GetPayoutWalletResponseDataOneOf1ScheduleToJSON(value.schedule),
  };
}

