import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsCancellation {
  preset: GetRentalSettingResponseDataDefaultsCancellationPresetEnum;
  tiers: Array<{ [key: string]: any; }>;
}

export enum GetRentalSettingResponseDataDefaultsCancellationPresetEnum {
  Custom = 'custom',
  Moderate = 'moderate',
  Strict = 'strict',
  Flexible = 'flexible'
}

export function GetRentalSettingResponseDataDefaultsCancellationFromJSON(json: any): GetRentalSettingResponseDataDefaultsCancellation {
  return GetRentalSettingResponseDataDefaultsCancellationFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsCancellationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsCancellation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'preset': json['preset'],
    'tiers': json['tiers'],
  };
}

export function GetRentalSettingResponseDataDefaultsCancellationToJSON(value?: GetRentalSettingResponseDataDefaultsCancellation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'preset': value.preset,
    'tiers': value.tiers,
  };
}

