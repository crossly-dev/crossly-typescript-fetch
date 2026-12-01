import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleProfileShipsFromValidateResponseData,
  CreateWholesaleProfileShipsFromValidateResponseDataFromJSON,
  CreateWholesaleProfileShipsFromValidateResponseDataFromJSONTyped,
  CreateWholesaleProfileShipsFromValidateResponseDataToJSON,
} from './CreateWholesaleProfileShipsFromValidateResponseData.ts';

export interface CreateWholesaleProfileShipsFromValidateResponse {
  data: CreateWholesaleProfileShipsFromValidateResponseData;
}

export function CreateWholesaleProfileShipsFromValidateResponseFromJSON(json: any): CreateWholesaleProfileShipsFromValidateResponse {
  return CreateWholesaleProfileShipsFromValidateResponseFromJSONTyped(json, false);
}

export function CreateWholesaleProfileShipsFromValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleProfileShipsFromValidateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleProfileShipsFromValidateResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleProfileShipsFromValidateResponseToJSON(value?: CreateWholesaleProfileShipsFromValidateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleProfileShipsFromValidateResponseDataToJSON(value.data),
  };
}

