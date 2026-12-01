import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaTensorBidConfirmResponse {
  status: CreateWeb3SolanaTensorBidConfirmResponseStatusEnum;
}

export enum CreateWeb3SolanaTensorBidConfirmResponseStatusEnum {
  Cancelled = 'cancelled',
  Sold = 'sold',
  Placed = 'placed'
}

export function CreateWeb3SolanaTensorBidConfirmResponseFromJSON(json: any): CreateWeb3SolanaTensorBidConfirmResponse {
  return CreateWeb3SolanaTensorBidConfirmResponseFromJSONTyped(json, false);
}

export function CreateWeb3SolanaTensorBidConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaTensorBidConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
  };
}

export function CreateWeb3SolanaTensorBidConfirmResponseToJSON(value?: CreateWeb3SolanaTensorBidConfirmResponse | null): any {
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

