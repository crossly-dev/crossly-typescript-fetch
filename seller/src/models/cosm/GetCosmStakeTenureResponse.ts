import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmStakeTenureResponseData,
  GetCosmStakeTenureResponseDataFromJSON,
  GetCosmStakeTenureResponseDataFromJSONTyped,
  GetCosmStakeTenureResponseDataToJSON,
} from './GetCosmStakeTenureResponseData.ts';

export interface GetCosmStakeTenureResponse {
  data: GetCosmStakeTenureResponseData;
}

export function GetCosmStakeTenureResponseFromJSON(json: any): GetCosmStakeTenureResponse {
  return GetCosmStakeTenureResponseFromJSONTyped(json, false);
}

export function GetCosmStakeTenureResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmStakeTenureResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmStakeTenureResponseDataFromJSON(json['data']),
  };
}

export function GetCosmStakeTenureResponseToJSON(value?: GetCosmStakeTenureResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmStakeTenureResponseDataToJSON(value.data),
  };
}

