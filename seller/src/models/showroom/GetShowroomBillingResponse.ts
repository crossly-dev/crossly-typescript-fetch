import { exists, mapValues } from '../../runtime.ts';
import {
  GetShowroomBillingResponseData,
  GetShowroomBillingResponseDataFromJSON,
  GetShowroomBillingResponseDataFromJSONTyped,
  GetShowroomBillingResponseDataToJSON,
} from './GetShowroomBillingResponseData.ts';

export interface GetShowroomBillingResponse {
  data: GetShowroomBillingResponseData;
}

export function GetShowroomBillingResponseFromJSON(json: any): GetShowroomBillingResponse {
  return GetShowroomBillingResponseFromJSONTyped(json, false);
}

export function GetShowroomBillingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomBillingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetShowroomBillingResponseDataFromJSON(json['data']),
  };
}

export function GetShowroomBillingResponseToJSON(value?: GetShowroomBillingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetShowroomBillingResponseDataToJSON(value.data),
  };
}

