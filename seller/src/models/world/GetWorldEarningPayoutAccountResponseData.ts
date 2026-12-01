import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldEarningPayoutAccountResponseData {
  status: string;
  accountId?: string;
  country?: string | null;
  payoutsSupported?: boolean;
  message?: string | null;
}

export function GetWorldEarningPayoutAccountResponseDataFromJSON(json: any): GetWorldEarningPayoutAccountResponseData {
  return GetWorldEarningPayoutAccountResponseDataFromJSONTyped(json, false);
}

export function GetWorldEarningPayoutAccountResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningPayoutAccountResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'payoutsSupported': !exists(json, 'payoutsSupported') ? undefined : json['payoutsSupported'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetWorldEarningPayoutAccountResponseDataToJSON(value?: GetWorldEarningPayoutAccountResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'accountId': value.accountId,
    'country': value.country,
    'payoutsSupported': value.payoutsSupported,
    'message': value.message,
  };
}

