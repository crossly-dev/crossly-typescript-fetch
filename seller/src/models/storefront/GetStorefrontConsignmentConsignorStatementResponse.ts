import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontConsignmentConsignorStatementResponseData,
  GetStorefrontConsignmentConsignorStatementResponseDataFromJSON,
  GetStorefrontConsignmentConsignorStatementResponseDataFromJSONTyped,
  GetStorefrontConsignmentConsignorStatementResponseDataToJSON,
} from './GetStorefrontConsignmentConsignorStatementResponseData.ts';

export interface GetStorefrontConsignmentConsignorStatementResponse {
  data: GetStorefrontConsignmentConsignorStatementResponseData;
}

export function GetStorefrontConsignmentConsignorStatementResponseFromJSON(json: any): GetStorefrontConsignmentConsignorStatementResponse {
  return GetStorefrontConsignmentConsignorStatementResponseFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorStatementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontConsignmentConsignorStatementResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontConsignmentConsignorStatementResponseToJSON(value?: GetStorefrontConsignmentConsignorStatementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontConsignmentConsignorStatementResponseDataToJSON(value.data),
  };
}

