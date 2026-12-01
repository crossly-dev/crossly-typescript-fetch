import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingCsvColumnResponseData,
  GetListingCsvColumnResponseDataFromJSON,
  GetListingCsvColumnResponseDataFromJSONTyped,
  GetListingCsvColumnResponseDataToJSON,
} from './GetListingCsvColumnResponseData.ts';

export interface GetListingCsvColumnResponse {
  data: GetListingCsvColumnResponseData;
}

export function GetListingCsvColumnResponseFromJSON(json: any): GetListingCsvColumnResponse {
  return GetListingCsvColumnResponseFromJSONTyped(json, false);
}

export function GetListingCsvColumnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCsvColumnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetListingCsvColumnResponseDataFromJSON(json['data']),
  };
}

export function GetListingCsvColumnResponseToJSON(value?: GetListingCsvColumnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetListingCsvColumnResponseDataToJSON(value.data),
  };
}

