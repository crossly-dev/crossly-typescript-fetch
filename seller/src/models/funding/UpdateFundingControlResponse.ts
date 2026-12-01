import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingControlResponseDataPolicy,
  GetFundingControlResponseDataPolicyFromJSON,
  GetFundingControlResponseDataPolicyFromJSONTyped,
  GetFundingControlResponseDataPolicyToJSON,
} from './GetFundingControlResponseDataPolicy.ts';

export interface UpdateFundingControlResponse {
  data: GetFundingControlResponseDataPolicy;
}

export function UpdateFundingControlResponseFromJSON(json: any): UpdateFundingControlResponse {
  return UpdateFundingControlResponseFromJSONTyped(json, false);
}

export function UpdateFundingControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingControlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingControlResponseDataPolicyFromJSON(json['data']),
  };
}

export function UpdateFundingControlResponseToJSON(value?: UpdateFundingControlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingControlResponseDataPolicyToJSON(value.data),
  };
}

