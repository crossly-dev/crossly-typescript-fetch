import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRegistryRequest {
  title?: string;
  kind?: CreateBuyerRegistryRequestKindEnum;
  eventDate?: string | null;
  message?: string | null;
  shipAddressId?: string | null;
}

export enum CreateBuyerRegistryRequestKindEnum {
  Other = 'other',
  Birthday = 'birthday',
  Wedding = 'wedding',
  Baby = 'baby',
  Housewarming = 'housewarming',
  Graduation = 'graduation'
}

export function CreateBuyerRegistryRequestFromJSON(json: any): CreateBuyerRegistryRequest {
  return CreateBuyerRegistryRequestFromJSONTyped(json, false);
}

export function CreateBuyerRegistryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRegistryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'eventDate': !exists(json, 'eventDate') ? undefined : json['eventDate'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'shipAddressId': !exists(json, 'shipAddressId') ? undefined : json['shipAddressId'],
  };
}

export function CreateBuyerRegistryRequestToJSON(value?: CreateBuyerRegistryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'kind': value.kind,
    'eventDate': value.eventDate,
    'message': value.message,
    'shipAddressId': value.shipAddressId,
  };
}

