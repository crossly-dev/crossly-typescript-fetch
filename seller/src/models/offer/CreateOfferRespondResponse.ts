import { exists, mapValues } from '../../runtime.ts';
export interface CreateOfferRespondResponse {
  floorCents?: number | null;
  floorSource?: CreateOfferRespondResponseFloorSourceEnum;
  ok: boolean;
  status: string;
}

export enum CreateOfferRespondResponseFloorSourceEnum {
  Listing = 'listing',
  Item = 'item',
  BreakEven = 'break_even'
}

export function CreateOfferRespondResponseFromJSON(json: any): CreateOfferRespondResponse {
  return CreateOfferRespondResponseFromJSONTyped(json, false);
}

export function CreateOfferRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'floorSource': !exists(json, 'floorSource') ? undefined : json['floorSource'],
    'ok': json['ok'],
    'status': json['status'],
  };
}

export function CreateOfferRespondResponseToJSON(value?: CreateOfferRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'floorCents': value.floorCents,
    'floorSource': value.floorSource,
    'ok': value.ok,
    'status': value.status,
  };
}

