import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareViewingBookingCancelResponse {
  id: string;
  status: CreateVaultMarketShareViewingBookingCancelResponseStatusEnum;
}

export enum CreateVaultMarketShareViewingBookingCancelResponseStatusEnum {
  Cancelled = 'cancelled',
  Booked = 'booked',
  Attended = 'attended',
  NoShow = 'no_show'
}

export function CreateVaultMarketShareViewingBookingCancelResponseFromJSON(json: any): CreateVaultMarketShareViewingBookingCancelResponse {
  return CreateVaultMarketShareViewingBookingCancelResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareViewingBookingCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareViewingBookingCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
  };
}

export function CreateVaultMarketShareViewingBookingCancelResponseToJSON(value?: CreateVaultMarketShareViewingBookingCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
  };
}

