import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerEventRsvpResponseData {
  status: CreateBuyerEventRsvpResponseDataStatusEnum;
}

export enum CreateBuyerEventRsvpResponseDataStatusEnum {
  Going = 'going',
  Interested = 'interested'
}

export function CreateBuyerEventRsvpResponseDataFromJSON(json: any): CreateBuyerEventRsvpResponseData {
  return CreateBuyerEventRsvpResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerEventRsvpResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerEventRsvpResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
  };
}

export function CreateBuyerEventRsvpResponseDataToJSON(value?: CreateBuyerEventRsvpResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
  };
}

