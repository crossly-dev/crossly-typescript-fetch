import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerEventRsvpRequest {
  status?: CreateBuyerEventRsvpRequestStatusEnum;
}

export enum CreateBuyerEventRsvpRequestStatusEnum {
  Going = 'going',
  Interested = 'interested'
}

export function CreateBuyerEventRsvpRequestFromJSON(json: any): CreateBuyerEventRsvpRequest {
  return CreateBuyerEventRsvpRequestFromJSONTyped(json, false);
}

export function CreateBuyerEventRsvpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerEventRsvpRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreateBuyerEventRsvpRequestToJSON(value?: CreateBuyerEventRsvpRequest | null): any {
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

