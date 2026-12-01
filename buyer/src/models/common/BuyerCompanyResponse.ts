import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerCompanyResponseData,
  BuyerCompanyResponseDataFromJSON,
  BuyerCompanyResponseDataFromJSONTyped,
  BuyerCompanyResponseDataToJSON,
} from './BuyerCompanyResponseData.ts';

export interface BuyerCompanyResponse {
  data?: BuyerCompanyResponseData | null;
}

export function BuyerCompanyResponseFromJSON(json: any): BuyerCompanyResponse {
  return BuyerCompanyResponseFromJSONTyped(json, false);
}

export function BuyerCompanyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerCompanyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : BuyerCompanyResponseDataFromJSON(json['data']),
  };
}

export function BuyerCompanyResponseToJSON(value?: BuyerCompanyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': BuyerCompanyResponseDataToJSON(value.data),
  };
}

