import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPulseResponseDataCares {
  monthCents: number;
  goalCents: number;
  month: string;
}

export function GetWorldPulseResponseDataCaresFromJSON(json: any): GetWorldPulseResponseDataCares {
  return GetWorldPulseResponseDataCaresFromJSONTyped(json, false);
}

export function GetWorldPulseResponseDataCaresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPulseResponseDataCares {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'monthCents': json['monthCents'],
    'goalCents': json['goalCents'],
    'month': json['month'],
  };
}

export function GetWorldPulseResponseDataCaresToJSON(value?: GetWorldPulseResponseDataCares | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'monthCents': value.monthCents,
    'goalCents': value.goalCents,
    'month': value.month,
  };
}

