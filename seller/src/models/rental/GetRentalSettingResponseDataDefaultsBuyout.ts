import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsBuyout {
  enabled: boolean;
  priceCents?: number | null;
  creditBps: number;
}

export function GetRentalSettingResponseDataDefaultsBuyoutFromJSON(json: any): GetRentalSettingResponseDataDefaultsBuyout {
  return GetRentalSettingResponseDataDefaultsBuyoutFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsBuyout {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'creditBps': json['creditBps'],
  };
}

export function GetRentalSettingResponseDataDefaultsBuyoutToJSON(value?: GetRentalSettingResponseDataDefaultsBuyout | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'priceCents': value.priceCents,
    'creditBps': value.creditBps,
  };
}

