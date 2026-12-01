import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalExtensionPayResponseData {
  clientSecret?: string | null;
  cents: number;
}

export function CreateBuyerRentalExtensionPayResponseDataFromJSON(json: any): CreateBuyerRentalExtensionPayResponseData {
  return CreateBuyerRentalExtensionPayResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerRentalExtensionPayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionPayResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'cents': json['cents'],
  };
}

export function CreateBuyerRentalExtensionPayResponseDataToJSON(value?: CreateBuyerRentalExtensionPayResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clientSecret': value.clientSecret,
    'cents': value.cents,
  };
}

