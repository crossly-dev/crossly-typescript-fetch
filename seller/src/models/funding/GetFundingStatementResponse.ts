import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingStatementResponseData,
  GetFundingStatementResponseDataFromJSON,
  GetFundingStatementResponseDataFromJSONTyped,
  GetFundingStatementResponseDataToJSON,
} from './GetFundingStatementResponseData.ts';

export interface GetFundingStatementResponse {
  data: GetFundingStatementResponseData;
}

export function GetFundingStatementResponseFromJSON(json: any): GetFundingStatementResponse {
  return GetFundingStatementResponseFromJSONTyped(json, false);
}

export function GetFundingStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingStatementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingStatementResponseDataFromJSON(json['data']),
  };
}

export function GetFundingStatementResponseToJSON(value?: GetFundingStatementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingStatementResponseDataToJSON(value.data),
  };
}

