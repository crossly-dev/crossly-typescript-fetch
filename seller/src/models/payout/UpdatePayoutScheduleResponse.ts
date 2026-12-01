import { exists, mapValues } from '../../runtime.ts';
import {
  UpdatePayoutScheduleResponseData,
  UpdatePayoutScheduleResponseDataFromJSON,
  UpdatePayoutScheduleResponseDataFromJSONTyped,
  UpdatePayoutScheduleResponseDataToJSON,
} from './UpdatePayoutScheduleResponseData.ts';

export interface UpdatePayoutScheduleResponse {
  data: UpdatePayoutScheduleResponseData;
}

export function UpdatePayoutScheduleResponseFromJSON(json: any): UpdatePayoutScheduleResponse {
  return UpdatePayoutScheduleResponseFromJSONTyped(json, false);
}

export function UpdatePayoutScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePayoutScheduleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdatePayoutScheduleResponseDataFromJSON(json['data']),
  };
}

export function UpdatePayoutScheduleResponseToJSON(value?: UpdatePayoutScheduleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdatePayoutScheduleResponseDataToJSON(value.data),
  };
}

