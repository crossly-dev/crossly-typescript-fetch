import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontConsignmentNeedsYouResponseData,
  GetStorefrontConsignmentNeedsYouResponseDataFromJSON,
  GetStorefrontConsignmentNeedsYouResponseDataFromJSONTyped,
  GetStorefrontConsignmentNeedsYouResponseDataToJSON,
} from './GetStorefrontConsignmentNeedsYouResponseData.ts';

export interface GetStorefrontConsignmentNeedsYouResponse {
  data: GetStorefrontConsignmentNeedsYouResponseData;
}

export function GetStorefrontConsignmentNeedsYouResponseFromJSON(json: any): GetStorefrontConsignmentNeedsYouResponse {
  return GetStorefrontConsignmentNeedsYouResponseFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentNeedsYouResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentNeedsYouResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontConsignmentNeedsYouResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontConsignmentNeedsYouResponseToJSON(value?: GetStorefrontConsignmentNeedsYouResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontConsignmentNeedsYouResponseDataToJSON(value.data),
  };
}

