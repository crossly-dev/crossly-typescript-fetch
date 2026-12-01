import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionEarningResponseEarnings,
  GetProductionEarningResponseEarningsFromJSON,
  GetProductionEarningResponseEarningsFromJSONTyped,
  GetProductionEarningResponseEarningsToJSON,
} from './GetProductionEarningResponseEarnings.ts';

export interface GetProductionEarningResponse {
  earnings: GetProductionEarningResponseEarnings;
}

export function GetProductionEarningResponseFromJSON(json: any): GetProductionEarningResponse {
  return GetProductionEarningResponseFromJSONTyped(json, false);
}

export function GetProductionEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionEarningResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'earnings': GetProductionEarningResponseEarningsFromJSON(json['earnings']),
  };
}

export function GetProductionEarningResponseToJSON(value?: GetProductionEarningResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'earnings': GetProductionEarningResponseEarningsToJSON(value.earnings),
  };
}

